/**
 * 文件系统相关IPC处理器
 * 单一职责：处理文件选择对话框相关的请求
 */
import { ipcMain, dialog } from 'electron';
import logger from '../utils/logger';

/**
 * 注册文件系统相关的IPC处理器
 */
export function registerFileHandlers(): void {
  // 选择图片文件
  ipcMain.handle('file:select-image', async () => {
    try {
      const result = await dialog.showOpenDialog({
        properties: ['openFile', 'multiSelections'],
        filters: [
          { name: '图片', extensions: ['jpg', 'jpeg', 'png', 'gif', 'webp'] },
          { name: '所有文件', extensions: ['*'] },
        ],
      });
      
      if (result.canceled) {
        return { success: false, data: [] };
      }
      
      logger.debug('[IPC] 选择图片文件:', result.filePaths);
      return { success: true, data: result.filePaths };
    } catch (error) {
      logger.error('[IPC] 选择图片文件失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  // 选择音频文件
  ipcMain.handle('file:select-audio', async () => {
    try {
      const result = await dialog.showOpenDialog({
        properties: ['openFile', 'multiSelections'],
        filters: [
          { name: '音频', extensions: ['mp3', 'wav', 'ogg', 'm4a'] },
          { name: '所有文件', extensions: ['*'] },
        ],
      });
      
      if (result.canceled) {
        return { success: false, data: [] };
      }
      
      logger.debug('[IPC] 选择音频文件:', result.filePaths);
      return { success: true, data: result.filePaths };
    } catch (error) {
      logger.error('[IPC] 选择音频文件失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  // 选择目录
  ipcMain.handle('file:select-directory', async () => {
    try {
      const result = await dialog.showOpenDialog({
        properties: ['openDirectory'],
      });
      
      if (result.canceled || result.filePaths.length === 0) {
        return { success: false, data: '' };
      }
      
      logger.debug('[IPC] 选择目录:', result.filePaths[0]);
      return { success: true, data: result.filePaths[0] };
    } catch (error) {
      logger.error('[IPC] 选择目录失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  logger.info('[IPC] 文件handlers注册完成');
}

