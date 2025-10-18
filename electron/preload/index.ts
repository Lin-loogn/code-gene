/**
 * Electron 预加载脚本
 * 单一职责：在渲染进程中暴露安全的 API
 */
import { contextBridge, ipcRenderer } from 'electron';

/**
 * 暴露给渲染进程的安全 API
 */
contextBridge.exposeInMainWorld('electronAPI', {
  // 应用信息
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  getAppPath: () => ipcRenderer.invoke('get-app-path'),
  
  // 平台信息
  platform: process.platform,
  
  // 环境信息
  isElectron: true,
});

/**
 * TypeScript 类型声明
 * 在渲染进程中可以通过 window.electronAPI 访问
 */
export interface ElectronAPI {
  getAppVersion: () => Promise<string>;
  getAppPath: () => Promise<string>;
  platform: NodeJS.Platform;
  isElectron: boolean;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

