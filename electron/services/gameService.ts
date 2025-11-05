/**
 * 游戏管理服务
 * 单一职责：游戏的业务逻辑（CRUD、版本管理、文件操作）
 */
import { GameRepository } from '../database/repositories/gameRepository';
import { FileService } from './fileService';
import { getLocalServer } from './localServerService';
import { generateSnowflakeId } from '../../shared/utils/snowflake';
import logger from '../utils/logger';
import type { Game, CreateGameInput, UpdateGameInput } from '../database/models/game';

export interface CreateGameParams {
  userId: number;
  title: string;
  description?: string;
  gameType?: string;
  gameStyle?: string;
  orientation: 'horizontal' | 'vertical';
  htmlContent: string;
  jsContent?: string;
  cssContent?: string;
}

export interface UpdateGameParams {
  gameId: number;
  title?: string;
  description?: string;
  htmlContent?: string;
  jsContent?: string;
  cssContent?: string;
}

export class GameService {
  private gameRepository: GameRepository;
  private fileService: FileService;
  
  constructor() {
    this.gameRepository = new GameRepository();
    this.fileService = new FileService();
  }
  
  /**
   * 创建游戏
   */
  async createGame(params: CreateGameParams): Promise<Game> {
    const gameId = generateSnowflakeId();
    const version = 1;
    
    try {
      logger.info(`[GameService] 开始创建游戏: ${params.title}`);
      
      // 1. 保存游戏文件到文件系统
      const filePath = await this.fileService.saveGameFiles({
        gameId,
        version,
        htmlContent: params.htmlContent,
        jsContent: params.jsContent,
        cssContent: params.cssContent,
      });
      
      // 2. 生成缩略图
      const thumbnailPath = await this.fileService.generateThumbnail(gameId, version);
      
      // 3. 创建游戏记录到数据库
      const gameInput: CreateGameInput = {
        id: gameId,
        userId: params.userId,
        title: params.title,
        description: params.description,
        gameType: params.gameType,
        gameStyle: params.gameStyle,
        orientation: params.orientation,
        thumbnail: thumbnailPath,
        filePath,
        isTemplate: false,
      };
      
      const game = this.gameRepository.create(gameInput);
      
      // 4. 创建版本记录
      this.gameRepository.createVersion(gameId, version, filePath, thumbnailPath);
      
      logger.info(`[GameService] 游戏创建成功: ${gameId}`);
      
      return game;
    } catch (error) {
      logger.error(`[GameService] 创建游戏失败:`, error);
      
      // 清理已创建的文件
      try {
        await this.fileService.deleteGameFiles(gameId);
      } catch (cleanupError) {
        logger.error(`[GameService] 清理文件失败:`, cleanupError);
      }
      
      throw error;
    }
  }
  
  /**
   * 更新游戏（创建新版本）
   */
  async updateGame(params: UpdateGameParams): Promise<Game> {
    const { gameId, ...updates } = params;
    
    try {
      logger.info(`[GameService] 开始更新游戏: ${gameId}`);
      
      // 1. 获取当前游戏信息
      const currentGame = this.gameRepository.findById(gameId);
      if (!currentGame) {
        throw new Error(`游戏不存在: ${gameId}`);
      }
      
      const newVersion = currentGame.currentVersion + 1;
      
      // 2. 如果有文件内容更新，创建新版本
      if (updates.htmlContent || updates.jsContent || updates.cssContent) {
        // 读取当前版本的文件内容
        const currentFiles = await this.fileService.readGameFiles(gameId, currentGame.currentVersion);
        
        // 保存新版本
        const filePath = await this.fileService.saveGameFiles({
          gameId,
          version: newVersion,
          htmlContent: updates.htmlContent || currentFiles.htmlContent,
          jsContent: updates.jsContent || currentFiles.jsContent,
          cssContent: updates.cssContent || currentFiles.cssContent,
        });
        
        // 生成新版本缩略图
        const thumbnailPath = await this.fileService.generateThumbnail(gameId, newVersion);
        
        // 创建版本记录
        this.gameRepository.createVersion(gameId, newVersion, filePath, thumbnailPath, '用户更新');
        
        // 更新游戏的当前版本
        this.gameRepository.update(gameId, {
          currentVersion: newVersion,
          thumbnail: thumbnailPath,
        });
      }
      
      // 3. 更新游戏基本信息
      if (updates.title || updates.description) {
        this.gameRepository.update(gameId, {
          title: updates.title,
          description: updates.description,
        });
      }
      
      const updatedGame = this.gameRepository.findById(gameId)!;
      
      logger.info(`[GameService] 游戏更新成功: ${gameId}, 新版本: ${updatedGame.currentVersion}`);
      
      return updatedGame;
    } catch (error) {
      logger.error(`[GameService] 更新游戏失败:`, error);
      throw error;
    }
  }
  
  /**
   * 删除游戏
   */
  async deleteGame(gameId: number): Promise<void> {
    try {
      logger.info(`[GameService] 开始删除游戏: ${gameId}`);
      
      // 1. 删除数据库记录（会级联删除版本记录和素材记录）
      const deleted = this.gameRepository.delete(gameId);
      
      if (!deleted) {
        throw new Error(`游戏不存在: ${gameId}`);
      }
      
      // 2. 删除文件系统中的游戏文件
      await this.fileService.deleteGameFiles(gameId);
      
      logger.info(`[GameService] 游戏删除成功: ${gameId}`);
    } catch (error) {
      logger.error(`[GameService] 删除游戏失败:`, error);
      throw error;
    }
  }
  
  /**
   * 获取游戏详情
   */
  getGameById(gameId: number): Game | null {
    return this.gameRepository.findById(gameId);
  }
  
  /**
   * 获取游戏列表
   */
  getAllGames(filter?: {
    userId?: number;
    gameType?: string;
    isTemplate?: boolean;
    limit?: number;
    offset?: number;
  }): Game[] {
    return this.gameRepository.findAll(filter);
  }
  
  /**
   * 获取游戏URL
   */
  getGameUrl(gameId: number, version?: number): string {
    const game = this.gameRepository.findById(gameId);
    if (!game) {
      throw new Error(`游戏不存在: ${gameId}`);
    }
    
    const localServer = getLocalServer();
    const targetVersion = version || game.currentVersion;
    
    return localServer.getGameUrl(gameId, targetVersion);
  }
  
  /**
   * 增加游玩次数
   */
  incrementPlayCount(gameId: number): void {
    this.gameRepository.incrementPlayCount(gameId);
  }
  
  /**
   * 获取游戏的所有版本
   */
  getGameVersions(gameId: number) {
    return this.gameRepository.getVersions(gameId);
  }
}







