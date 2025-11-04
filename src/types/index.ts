
// ==================== 消息相关类型 ====================

/** 消息发送者类型 */
export type MessageRole = 'user' | 'assistant' | 'system';

/** 消息状态 */
export type MessageStatus = 'sending' | 'success' | 'error';

/** SSE事件类型（用于消息展示） */
export type ChatMessageEventType = 
  | 'user'          // 用户消息
  | 'thinking'      // AI思考
  | 'generating'    // 生成中
  | 'message'       // AI说明
  | 'code_block'    // 代码片段
  | 'complete'      // 完成
  | 'error';        // 错误

/** 聊天消息接口 */
export interface ChatMessage {
  id: string;
  role: MessageRole;
  eventType?: ChatMessageEventType; // SSE事件类型
  content: string;
  timestamp: number;
  status?: MessageStatus;
  progress?: number; // 进度（0-100），用于显示AI生成进度
  roundId?: string; // 回合ID，用于分组
  // 扩展字段：未来可能需要附加数据
  metadata?: Record<string, any>;
}

// ==================== 游戏相关类型 ====================

/** 游戏状态 */
export type GameStatus = 'idle' | 'loading' | 'running' | 'paused' | 'error';

/** 游戏配置接口 */
export interface GameConfig {
  id: number;        // 使用雪花算法生成的 long 类型 ID
  title: string;
  description?: string;
  code: string; // 游戏的JS/TS代码
  createdAt: number;
  updatedAt: number;
}

/** 游戏运行时信息 */
export interface GameRuntime {
  config: GameConfig;
  status: GameStatus;
  error?: string;
}

// ==================== 游戏素材相关类型 ====================

/** 素材类型 */
export type AssetType = 'image' | 'audio' | 'sprite' | 'tilemap' | 'other';

/** 游戏素材接口 */
export interface GameAsset {
  id: string;
  name: string;
  type: AssetType;
  url: string;
  thumbnail?: string;
  size?: number; // 文件大小(bytes)
  metadata?: {
    width?: number;
    height?: number;
    duration?: number; // 音频时长
    [key: string]: any;
  };
}

// ==================== API 相关类型 ====================

/** API 响应基础接口 */
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/** 创建游戏请求 */
export interface CreateGameRequest {
  userMessage: string; // 用户的自然语言描述
  conversationId?: string; // 会话ID，用于上下文关联
}

/** 创建游戏响应 */
export interface CreateGameResponse {
  game: GameConfig;
  conversationId: string;
  assistantMessage: string; // AI的回复消息
}

// ==================== UI 相关类型 ====================

/** Tab 类型 */
export type TabType = 'game' | 'assets' | 'code'; // code预留给未来的代码查看功能

/** Tab 配置 */
export interface TabConfig {
  key: TabType;
  label: string;
  icon?: string;
  disabled?: boolean; // 是否禁用（用于未实现的功能）
}

// ==================== 开发配置相关类型 ====================

/** 开发配置接口 */
export interface DevelopmentConfig {
  gameType: import('./api').GameType;
  gameStyle: import('./api').GameStyle;
  gameOrientation: import('./api').GameOrientation;
  gameControl: import('./api').GameControl;
}

// ==================== 游戏库相关类型 ====================

/** 游戏库类型 */
export type GameLibraryType = 'my' | 'system'; // 我的游戏 | 系统游戏

/** 游戏库游戏信息 */
export interface GameLibraryItem {
  id: number;        // 使用雪花算法生成的 long 类型 ID
  name: string;
  thumbnail: string; // 简略图URL或颜色
  description?: string;
  type: GameLibraryType;
  createdAt: number;
  updatedAt: number;
}

// ==================== 扩展性预留 ====================

/** 
 * 扩展点：代码查看功能（未来实现）
 * 预留接口定义，方便后续扩展
 */
export interface CodeViewConfig {
  language: 'javascript' | 'typescript';
  code: string;
  readOnly: boolean;
  theme?: 'light' | 'dark';
}

/**
 * 扩展点：用户配置
 * 未来可能需要的用户设置
 */
export interface UserPreferences {
  theme?: 'light' | 'dark';
  fontSize?: number;
  enableSound?: boolean;
  [key: string]: any; // 灵活扩展
}

// ==================== 游戏游玩相关类型 ====================

/** 游戏游玩状态 */
export type GamePlayState = 
  | 'loading'    // 加载中
  | 'ready'      // 准备就绪
  | 'playing'    // 游戏中
  | 'paused'     // 暂停
  | 'gameOver'   // 游戏结束
  | 'victory';   // 胜利

/** 吉祥物动画状态 */
export type MascotAnimation = 
  | 'idle'        // 待机
  | 'cheering'    // 欢呼
  | 'sad'         // 难过
  | 'celebrating' // 庆祝
  | 'thinking';   // 思考

/** 游戏数据 */
export interface GamePlayData {
  score: number;
  lives: number;
  level: number;
  timeElapsed: number;
  combo: number;
}

/** 游戏控制状态 */
export interface GamePlayControls {
  pause: boolean;
  muted: boolean;
  fullscreen: boolean;
}

// ==================== 配置相关类型 ====================

/** 配置步骤类型 */
export type ConfigStep = 'initial' | 'gameOrientation' | 'gameType' | 'gameStyle' | 'gameControl' | 'recentGames';

/** 配置选项类型 */
export interface ConfigOption {
  id: string;
  name: string;
  emoji: string;
  description?: string;
  lastEdit?: string;
}

/** 配置问题类型 */
export interface ConfigQuestion {
  title: string;
  options: ConfigOption[];
}

// ==================== 导出所有 API 类型 ====================

export * from './api';

// ==================== 导出配置相关类型 ====================

export * from './config';

