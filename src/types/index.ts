

// ==================== 消息相关类型 ====================

/** 消息发送者类型 */
export type MessageRole = 'user' | 'assistant' | 'system';

/** 消息状态 */
export type MessageStatus = 'sending' | 'success' | 'error';

/** 聊天消息接口 */
export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
  status?: MessageStatus;
  // 扩展字段：未来可能需要附加数据
  metadata?: Record<string, any>;
}

// ==================== 游戏相关类型 ====================

/** 游戏状态 */
export type GameStatus = 'idle' | 'loading' | 'running' | 'paused' | 'error';

/** 游戏配置接口 */
export interface GameConfig {
  id: string;
  title: string;
  description?: string;
  url: string; // 游戏访问URL
  code?: string; // 游戏代码
  createdAt: number;
  updatedAt: number;
}

/** 游戏运行时信息 */
export interface GameRuntime {
  id: string;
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
  gameConfig: {
    gameType: GameType;
    gameStyle: GameStyle;
    gameOrientation: GameOrientation;
    gameControl: GameControl;
  };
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

// ==================== 游戏库相关类型 ====================

/** 游戏库类型 */
export type GameLibraryType = 'my' | 'system'; // 我的游戏 | 系统游戏

/** 游戏库游戏信息 */
export interface GameLibraryItem {
  id: string;
  name: string;
  thumbnail: string; // 简略图URL或颜色
  description?: string;
  type: GameLibraryType;
  createdAt: number;
  updatedAt: number;
}

// ==================== 开发配置相关类型 ====================

/** 游戏类型 */
export type GameType = 'platform' | 'puzzle' | 'action' | 'racing' | 'puzzle-match' | 'other';

/** 游戏风格 */
export type GameStyle = 'cute' | 'anime' | 'pixel' | 'fantasy' | 'sci-fi' | 'other';

/** 游戏方向 */
export type GameOrientation = 'landscape' | 'portrait';

/** 游戏操作方式 */
export type GameControl = 'keyboard' | 'mouse' | 'touch' | 'mixed' | 'other';

/** 开发配置接口 */
export interface DevelopmentConfig {
  gameType: GameType;
  gameStyle: GameStyle;
  gameOrientation: GameOrientation;
  gameControl: GameControl;
}

// ==================== 游戏游玩相关类型 ====================

/** 游戏状态 */
export type GamePlayState = 
  | 'loading'    // 加载中
  | 'ready'      // 准备开始
  | 'playing'    // 游戏中
  | 'paused'     // 已暂停
  | 'gameOver'   // 游戏结束
  | 'victory';   // 胜利

/** 吉祥物动画状态 */
export type MascotAnimation = 
  | 'idle'          // 待机（浮动+眨眼）
  | 'talking'       // 说话（嘴部动画）
  | 'cheering'      // 加油（挥手）
  | 'celebrating'   // 庆祝（跳跃+撒花）
  | 'sad';          // 失落（低头）

/** 游戏数据 */
export interface GamePlayData {
  score: number;
  lives: number;
  level: number;
  timeElapsed?: number;
  combo?: number;
}

/** 对话气泡变体 */
export type DialogueVariant = 'default' | 'success' | 'warning' | 'info';

/** 游戏控制 */
export interface GamePlayControls {
  pause: boolean;
  muted: boolean;
  fullscreen: boolean;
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



