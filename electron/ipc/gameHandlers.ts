/**
 * 游戏相关IPC处理器
 * 单一职责：处理游戏管理相关的请求
 */
import { ipcMain } from 'electron';
import logger from '../utils/logger';
import { GameService } from '../services/gameService';
import type { CreateGameParams, UpdateGameParams, GameFilter } from '../../shared/types/ipc-events';

const gameService = new GameService();

/**
 * 注册游戏相关的IPC处理器
 */
export function registerGameHandlers(): void {
  // 创建游戏
  ipcMain.handle('game:create', async (_, params: CreateGameParams) => {
    try {
      logger.info('[IPC] 创建游戏请求:', params);
      
      const game = await gameService.createGame({
        userId: params.userId,
        title: params.title,
        description: params.description,
        gameType: params.gameType,
        gameStyle: params.gameStyle,
        orientation: params.orientation,
        htmlContent: params.htmlContent,
        jsContent: params.jsContent,
      });
      
      // 获取游戏URL
      const gameUrl = gameService.getGameUrl(game.id);
      
      return { 
        success: true, 
        data: {
          ...game,
          htmlUrl: gameUrl,
        }
      };
    } catch (error) {
      logger.error('[IPC] 创建游戏失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  // 更新游戏
  ipcMain.handle('game:update', async (_, params: UpdateGameParams) => {
    try {
      logger.info('[IPC] 更新游戏请求:', params);
      
      const game = await gameService.updateGame({
        gameId: params.gameId,
        title: params.title,
        description: params.description,
        htmlContent: params.htmlContent,
        jsContent: params.jsContent,
      });
      
      // 获取游戏URL
      const gameUrl = gameService.getGameUrl(game.id);
      
      return { 
        success: true, 
        data: {
          ...game,
          htmlUrl: gameUrl,
        }
      };
    } catch (error) {
      logger.error('[IPC] 更新游戏失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  // 删除游戏
  ipcMain.handle('game:delete', async (_, gameId: number) => {
    try {
      logger.info('[IPC] 删除游戏请求:', gameId);
      
      await gameService.deleteGame(gameId);
      
      return { 
        success: true, 
        data: { gameId }
      };
    } catch (error) {
      logger.error('[IPC] 删除游戏失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  // 根据ID获取游戏
  ipcMain.handle('game:get-by-id', async (_, gameId: number) => {
    try {
      logger.info('[IPC] 获取游戏请求:', gameId);
      
      const game = gameService.getGameById(gameId);
      
      if (!game) {
        return { 
          success: false, 
          error: `游戏不存在: ${gameId}`
        };
      }
      
      return { 
        success: true, 
        data: game,
      };
    } catch (error) {
      logger.error('[IPC] 获取游戏失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  // 获取游戏列表
  ipcMain.handle('game:get-all', async (_, filter?: GameFilter) => {
    try {
      logger.info('[IPC] 获取游戏列表请求:', filter);
      
      const games = gameService.getAllGames({
        userId: filter?.userId,
        gameType: filter?.gameType,
        isTemplate: filter?.isTemplate,
      });
      
      return { 
        success: true, 
        data: games,
      };
    } catch (error) {
      logger.error('[IPC] 获取游戏列表失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  // 获取游戏URL
  ipcMain.handle('game:get-url', async (_, gameId: number, version?: number) => {
    try {
      logger.info('[IPC] 获取游戏URL请求:', { gameId, version });
      
      const url = gameService.getGameUrl(gameId, version);
      
      logger.debug('[IPC] 游戏URL:', url);
      return { success: true, data: url };
    } catch (error) {
      logger.error('[IPC] 获取游戏URL失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  logger.info('[IPC] 游戏handlers注册完成');
}

