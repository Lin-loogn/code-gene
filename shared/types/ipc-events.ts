/**
 * IPC事件类型定义（主进程和渲染进程共享）
 * 单一职责：定义electronAPI的完整类型，确保类型安全
 */

// ==================== 游戏相关类型 ====================

export interface CreateGameParams {
  userId: number;
  title: string;
  description?: string;
  gameType: string;
  gameStyle: string;
  orientation: 'horizontal' | 'vertical';
  htmlContent: string;
  jsContent: string;
  assets?: any[];
}

export interface UpdateGameParams {
  gameId: number;
  title?: string;
  description?: string;
  htmlContent?: string;
  jsContent?: string;
  assets?: any[];
}

export interface GameFilter {
  gameType?: string;
  isTemplate?: boolean;
  userId?: number;
}

// ==================== 素材相关类型 ====================

export interface UploadAssetParams {
  gameId: number;
  version: number;
  file: File;
}

// ==================== AI对话相关类型 ====================

export interface StreamChatParams {
  sessionId: number;
  message: string;
  orientation?: 'horizontal' | 'vertical';
  gameContext?: any;
  userId?: number;
  images?: File[];
}

export interface StreamChatCallback {
  (event: string, data: any): void;
}

// ==================== ElectronAPI 完整定义 ====================

export interface ElectronAPI {
  // 应用信息
  getAppVersion: () => Promise<string>;
  getAppPath: () => Promise<string>;
  platform: NodeJS.Platform;
  isElectron: boolean;
  
  // 游戏管理
  game: {
    create: (params: CreateGameParams) => Promise<any>;
    update: (params: UpdateGameParams) => Promise<any>;
    delete: (gameId: number) => Promise<any>;
    getById: (gameId: number) => Promise<any>;
    getAll: (filter?: GameFilter) => Promise<any>;
    getUrl: (gameId: number, version?: number) => Promise<string>;
  };
  
  // 素材管理
  asset: {
    upload: (params: UploadAssetParams) => Promise<any>;
    delete: (assetId: number) => Promise<any>;
    getByGameId: (gameId: number, version?: number) => Promise<any>;
  };
  
  // 文件系统操作
  file: {
    selectImage: () => Promise<string[]>;
    selectAudio: () => Promise<string[]>;
    selectDirectory: () => Promise<string>;
  };
  
  // AI对话
  ai: {
    streamChat: (params: StreamChatParams, callback: StreamChatCallback) => Promise<void>;
  };
}

// ==================== 全局类型声明 ====================

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

export {};







