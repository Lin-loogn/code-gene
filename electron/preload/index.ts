/**
 * Electron 预加载脚本
 * 单一职责：在渲染进程中暴露安全的 API
 */
import { contextBridge, ipcRenderer } from 'electron';
import type { ElectronAPI } from '../../shared/types/ipc-events';

/**
 * 暴露给渲染进程的完整 API
 */
const electronAPI: ElectronAPI = {
  // 应用信息
  getAppVersion: () => ipcRenderer.invoke('app:get-version'),
  getAppPath: () => ipcRenderer.invoke('app:get-path'),
  platform: process.platform,
  isElectron: true,
  
  // 游戏管理
  game: {
    create: (params) => ipcRenderer.invoke('game:create', params),
    update: (params) => ipcRenderer.invoke('game:update', params),
    delete: (gameId) => ipcRenderer.invoke('game:delete', gameId),
    getById: (gameId) => ipcRenderer.invoke('game:get-by-id', gameId),
    getAll: (filter) => ipcRenderer.invoke('game:get-all', filter),
    getUrl: (gameId, version) => ipcRenderer.invoke('game:get-url', gameId, version),
  },
  
  // 素材管理
  asset: {
    upload: (params) => ipcRenderer.invoke('asset:upload', params),
    delete: (assetId) => ipcRenderer.invoke('asset:delete', assetId),
    getByGameId: (gameId, version) => ipcRenderer.invoke('asset:get-by-game-id', gameId, version),
  },
  
  // 文件系统操作
  file: {
    selectImage: () => ipcRenderer.invoke('file:select-image'),
    selectAudio: () => ipcRenderer.invoke('file:select-audio'),
    selectDirectory: () => ipcRenderer.invoke('file:select-directory'),
  },
  
  // AI对话
  ai: {
    streamChat: (params, callback) => {
      const channel = `ai:stream-${Date.now()}`;
      
      // 监听流式响应
      ipcRenderer.on(channel, (_, data) => {
        callback(data.event, data.data);
      });
      
      // 发送请求
      return ipcRenderer.invoke('ai:stream-chat', { ...params, channel });
    },
  },
};

// 暴露到 window 对象
contextBridge.exposeInMainWorld('electronAPI', electronAPI);

