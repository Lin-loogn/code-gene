/**
 * 文件系统服务
 * 单一职责：管理游戏文件和素材的文件系统操作
 */
import fs from 'fs-extra';
import path from 'path';
import { getPathManager } from '../utils/paths';
import logger from '../utils/logger';

export class FileService {
  /**
   * 保存游戏文件
   */
  async saveGameFiles(params: {
    gameId: number;
    version: number;
    htmlContent: string;
    jsContent?: string;
    cssContent?: string;
  }): Promise<string> {
    const pathManager = getPathManager();
    const versionPath = pathManager.getGameVersionPath(params.gameId, params.version);
    
    try {
      // 确保目录存在
      await fs.ensureDir(versionPath);
      
      // 保存 HTML 文件
      const htmlPath = path.join(versionPath, 'index.html');
      await fs.writeFile(htmlPath, params.htmlContent, 'utf-8');
      
      // 保存 JS 文件（如果有）
      if (params.jsContent) {
        const jsPath = path.join(versionPath, 'game.js');
        await fs.writeFile(jsPath, params.jsContent, 'utf-8');
      }
      
      // 保存 CSS 文件（如果有）
      if (params.cssContent) {
        const cssPath = path.join(versionPath, 'style.css');
        await fs.writeFile(cssPath, params.cssContent, 'utf-8');
      }
      
      // 创建 assets 目录
      const assetsPath = pathManager.getGameAssetsPath(params.gameId, params.version);
      await fs.ensureDir(path.join(assetsPath, 'images'));
      await fs.ensureDir(path.join(assetsPath, 'audio'));
      await fs.ensureDir(path.join(assetsPath, 'sprites'));
      
      logger.info(`[FileService] 保存游戏文件: ${params.gameId} v${params.version}`);
      
      return versionPath;
    } catch (error) {
      logger.error(`[FileService] 保存游戏文件失败:`, error);
      throw error;
    }
  }
  
  /**
   * 读取游戏文件
   */
  async readGameFiles(gameId: number, version: number): Promise<{
    htmlContent: string;
    jsContent?: string;
    cssContent?: string;
  }> {
    const pathManager = getPathManager();
    const versionPath = pathManager.getGameVersionPath(gameId, version);
    
    try {
      const htmlPath = path.join(versionPath, 'index.html');
      const htmlContent = await fs.readFile(htmlPath, 'utf-8');
      
      let jsContent: string | undefined;
      const jsPath = path.join(versionPath, 'game.js');
      if (await fs.pathExists(jsPath)) {
        jsContent = await fs.readFile(jsPath, 'utf-8');
      }
      
      let cssContent: string | undefined;
      const cssPath = path.join(versionPath, 'style.css');
      if (await fs.pathExists(cssPath)) {
        cssContent = await fs.readFile(cssPath, 'utf-8');
      }
      
      return { htmlContent, jsContent, cssContent };
    } catch (error) {
      logger.error(`[FileService] 读取游戏文件失败:`, error);
      throw error;
    }
  }
  
  /**
   * 删除游戏文件
   */
  async deleteGameFiles(gameId: number, version?: number): Promise<void> {
    const pathManager = getPathManager();
    
    try {
      if (version !== undefined) {
        // 删除指定版本
        const versionPath = pathManager.getGameVersionPath(gameId, version);
        await fs.remove(versionPath);
        logger.info(`[FileService] 删除游戏版本: ${gameId} v${version}`);
      } else {
        // 删除整个游戏目录
        const gamePath = pathManager.getGamePath(gameId);
        await fs.remove(gamePath);
        logger.info(`[FileService] 删除游戏: ${gameId}`);
      }
    } catch (error) {
      logger.error(`[FileService] 删除游戏文件失败:`, error);
      throw error;
    }
  }
  
  /**
   * 保存素材文件
   */
  async saveAssetFile(params: {
    gameId: number;
    version: number;
    fileName: string;
    fileData: Buffer | string;
    assetType: 'images' | 'audio' | 'sprites';
  }): Promise<string> {
    const pathManager = getPathManager();
    const assetsPath = pathManager.getGameAssetsPath(params.gameId, params.version);
    const targetPath = path.join(assetsPath, params.assetType, params.fileName);
    
    try {
      // 确保目录存在
      await fs.ensureDir(path.dirname(targetPath));
      
      // 保存文件
      await fs.writeFile(targetPath, params.fileData);
      
      logger.info(`[FileService] 保存素材文件: ${params.fileName}`);
      
      return targetPath;
    } catch (error) {
      logger.error(`[FileService] 保存素材文件失败:`, error);
      throw error;
    }
  }
  
  /**
   * 复制素材文件
   */
  async copyAssetFile(sourcePath: string, params: {
    gameId: number;
    version: number;
    fileName: string;
    assetType: 'images' | 'audio' | 'sprites';
  }): Promise<string> {
    const pathManager = getPathManager();
    const assetsPath = pathManager.getGameAssetsPath(params.gameId, params.version);
    const targetPath = path.join(assetsPath, params.assetType, params.fileName);
    
    try {
      // 确保目录存在
      await fs.ensureDir(path.dirname(targetPath));
      
      // 复制文件
      await fs.copy(sourcePath, targetPath);
      
      logger.info(`[FileService] 复制素材文件: ${params.fileName}`);
      
      return targetPath;
    } catch (error) {
      logger.error(`[FileService] 复制素材文件失败:`, error);
      throw error;
    }
  }
  
  /**
   * 删除素材文件
   */
  async deleteAssetFile(filePath: string): Promise<void> {
    try {
      await fs.remove(filePath);
      logger.info(`[FileService] 删除素材文件: ${filePath}`);
    } catch (error) {
      logger.error(`[FileService] 删除素材文件失败:`, error);
      throw error;
    }
  }
  
  /**
   * 生成缩略图（简单实现，实际可能需要使用图像处理库）
   */
  async generateThumbnail(gameId: number, version: number): Promise<string> {
    const pathManager = getPathManager();
    const thumbnailPath = pathManager.getThumbnailPath(gameId, version);
    
    try {
      // TODO: 实际实现中，应该截取游戏画面或使用默认图片
      // 这里先创建一个空文件作为占位
      const defaultThumbnail = path.join(__dirname, '../../resources/default-thumbnail.png');
      
      // 如果默认缩略图存在，复制它
      if (await fs.pathExists(defaultThumbnail)) {
        await fs.copy(defaultThumbnail, thumbnailPath);
      } else {
        // 创建一个标记文件
        await fs.ensureDir(path.dirname(thumbnailPath));
        await fs.writeFile(thumbnailPath, '');
      }
      
      logger.info(`[FileService] 生成缩略图: ${thumbnailPath}`);
      
      return thumbnailPath;
    } catch (error) {
      logger.error(`[FileService] 生成缩略图失败:`, error);
      // 缩略图生成失败不应该阻止游戏创建
      return '';
    }
  }
  
  /**
   * 获取文件大小
   */
  async getFileSize(filePath: string): Promise<number> {
    try {
      const stats = await fs.stat(filePath);
      return stats.size;
    } catch (error) {
      logger.error(`[FileService] 获取文件大小失败:`, error);
      return 0;
    }
  }
  
  /**
   * 检查文件是否存在
   */
  async fileExists(filePath: string): Promise<boolean> {
    return fs.pathExists(filePath);
  }
}







