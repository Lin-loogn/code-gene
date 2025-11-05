/**
 * AI对话相关IPC处理器
 * 单一职责：处理AI对话相关的请求（流式通信）
 */
import { ipcMain } from 'electron';
import logger from '../utils/logger';
import type { StreamChatParams } from '../../shared/types/ipc-events';

/**
 * 注册AI对话相关的IPC处理器
 */
export function registerAIHandlers(): void {
  // 流式对话（Phase 3 实现）
  ipcMain.handle('ai:stream-chat', async (event, params: StreamChatParams & { channel: string }) => {
    try {
      logger.info('[IPC] AI流式对话请求:', params);
      
      const { channel } = params;
      const webContents = event.sender;
      
      // TODO: Phase 3 实现
      // 1. 调用后端AI API（或本地模型）
      // 2. 将流式响应通过channel发送给渲染进程
      // 3. 处理错误情况
      
      // 模拟流式响应（示例）
      setTimeout(() => {
        webContents.send(channel, {
          event: 'thinking',
          data: { 
            id: 'msg_001',
            content: '正在思考中...',
            progress: 10
          }
        });
      }, 500);
      
      setTimeout(() => {
        webContents.send(channel, {
          event: 'complete',
          data: { 
            content: 'AI对话功能将在 Phase 3 实现',
            progress: 100
          }
        });
      }, 1500);
      
      return { success: true, data: { message: 'AI流式对话已启动' } };
    } catch (error) {
      logger.error('[IPC] AI流式对话失败:', error);
      return { success: false, error: (error as Error).message };
    }
  });
  
  logger.info('[IPC] AI handlers注册完成');
}

