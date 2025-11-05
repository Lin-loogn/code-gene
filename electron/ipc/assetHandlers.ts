/**
 * 素材相关IPC处理器
 * 单一职责：处理游戏素材管理相关的请求
 */
import { ipcMain } from 'electron';
import logger from '../utils/logger';
import type { UploadAssetParams } from '../../shared/types/ipc-events';

/**
 * 注册素材相关的IPC处理器
 */
export function registerAssetHandlers(): void {
  // 上传素材（Phase 3 实现）
  ipcMain.handle('asset:upload', async (_, params: UploadAssetParams) => {
    try {
      logger.info('[IPC] 上传素材请求:', params);
      
      // TODO: Phase 3 实现
      // 1. 保存素材文件到游戏目录
      // 2. 写入数据库
      // 3. 返回素材信息
      
      return { 
        success: true, 
        data: {
          message: '素材上传功能将在 Phase 3 实现',
        }
      };
    } catch (error) {
      logger.error('[IPC] 上传素材失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  // 删除素材（Phase 3 实现）
  ipcMain.handle('asset:delete', async (_, assetId: number) => {
    try {
      logger.info('[IPC] 删除素材请求:', assetId);
      
      // TODO: Phase 3 实现
      
      return { 
        success: true, 
        data: {
          message: '素材删除功能将在 Phase 3 实现',
        }
      };
    } catch (error) {
      logger.error('[IPC] 删除素材失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  // 获取游戏素材列表（Phase 2 实现）
  ipcMain.handle('asset:get-by-game-id', async (_, gameId: number, version?: number) => {
    try {
      logger.info('[IPC] 获取游戏素材请求:', { gameId, version });
      
      // TODO: Phase 2 实现
      
      return { 
        success: true, 
        data: [],
      };
    } catch (error) {
      logger.error('[IPC] 获取游戏素材失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  logger.info('[IPC] 素材handlers注册完成');
}

