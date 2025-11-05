/**
 * 应用相关IPC处理器
 * 单一职责：处理应用信息相关的请求
 */
import { ipcMain, app } from 'electron';
import logger from '../utils/logger';
import { getPathManager } from '../utils/paths';

/**
 * 注册应用相关的IPC处理器
 */
export function registerAppHandlers(): void {
  // 获取应用版本
  ipcMain.handle('app:get-version', async () => {
    try {
      const version = app.getVersion();
      logger.debug('[IPC] 获取应用版本:', version);
      return { success: true, data: version };
    } catch (error) {
      logger.error('[IPC] 获取应用版本失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  // 获取用户数据路径
  ipcMain.handle('app:get-path', async () => {
    try {
      const pathManager = getPathManager();
      const userDataPath = pathManager.userDataPath;
      logger.debug('[IPC] 获取用户数据路径:', userDataPath);
      return { success: true, data: userDataPath };
    } catch (error) {
      logger.error('[IPC] 获取用户数据路径失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  logger.info('[IPC] 应用handlers注册完成');
}

