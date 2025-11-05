/**
 * IPC处理器统一注册
 * 单一职责：注册所有IPC handlers
 */
import { registerAppHandlers } from './appHandlers';
import { registerFileHandlers } from './fileHandlers';
import { registerGameHandlers } from './gameHandlers';
import { registerAssetHandlers } from './assetHandlers';
import { registerAIHandlers } from './aiHandlers';
import logger from '../utils/logger';

/**
 * 注册所有IPC处理器
 */
export function registerAllIpcHandlers(): void {
  logger.info('[IPC] 开始注册所有IPC handlers...');
  
  // 注册各模块的handlers
  registerAppHandlers();
  registerFileHandlers();
  registerGameHandlers();
  registerAssetHandlers();
  registerAIHandlers();
  
  logger.info('[IPC] 所有IPC handlers注册完成');
}

