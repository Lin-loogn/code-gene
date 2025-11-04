/**
 * API 相关类型定义
 * 单一职责：定义所有与后端接口交互相关的类型
 */

// ==================== 通用响应类型 ====================

/** 统一响应格式 */
export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  msg: string;
}

// ==================== AI对话接口相关类型 ====================

/** 游戏朝向 */
export type GameOrientation = 'horizontal' | 'vertical';

/** 游戏类型 */
export type GameType = 
  | 'platform'      // 平台跳跃
  | 'puzzle'        // 益智解谜
  | 'action'        // 动作冒险
  | 'racing'        // 赛车竞速
  | 'puzzle-match'  // 消除匹配
  | 'other';        // 其他

/** 游戏风格 */
export type GameStyle = 
  | 'cute'     // 可爱卡通
  | 'anime'    // 动漫二次元
  | 'pixel'    // 像素复古
  | 'fantasy'  // 奇幻魔法
  | 'sci-fi'   // 科幻未来
  | 'other';   // 其他

/** 游戏控制方式 */
export type GameControl = 
  | 'keyboard'  // 键盘
  | 'mouse'     // 鼠标
  | 'touch'     // 触屏
  | 'mixed'     // 混合
  | 'other';    // 其他

/** 游戏配置 */
export interface GameConfigParams {
  gameType?: GameType;
  gameStyle?: GameStyle;
  gameControl?: GameControl;
}

/** 游戏上下文 */
export interface GameContext {
  gameId?: number;           // 游戏ID（编辑已有游戏时传入）
  gameVersion?: number;      // 当前编辑游戏的版本号
  isTemplate: boolean;       // 是否基于模板游戏开发
  gameConfig?: GameConfigParams;
}

/** 聊天请求参数 */
export interface ChatRequestParams {
  message: string;           // 用户输入的消息内容
  orientation?: GameOrientation; // 游戏朝向
  images?: File[];           // 上传的图片素材
  gameContext?: GameContext; // 游戏上下文
  userId?: number;           // 用户ID（预留字段）
}

/** SSE 事件类型 */
export type SSEEventType = 
  | 'thinking'      // AI分析需求
  | 'generating'    // 代码生成中
  | 'code_block'    // 生成代码片段
  | 'message'       // AI向用户说明
  | 'complete'      // 生成完成
  | 'error';        // 发生错误

/** thinking 事件数据 */
export interface ThinkingEventData {
  id: string;           // 消息ID，用于增量更新
  content: string;
  progress: number;     // 整体进度 0-100
}

/** generating 事件数据 */
export interface GeneratingEventData {
  id: string;           // 消息ID
  content: string;
  progress: number;     // 整体进度 0-100
}

/** code_block 事件数据（预留字段） */
export interface CodeBlockEventData {
  id: string;           // 消息ID
  language: string;
  code: string;
  description: string;
  progress: number;     // 整体进度 0-100
}

/** message 事件数据 */
export interface MessageEventData {
  id: string;           // 消息ID
  content: string;
  progress: number;     // 整体进度 0-100
}

/** complete 事件数据 */
export interface CompleteEventData {
  content: string;        // AI完成提示消息
  gameId: number;
  sessionId: number;
  htmlUrl: string;
  version: number;
  thumbnail: string;
  title: string;
  description: string;
  orientation: GameOrientation;
  createdAt: number;
  progress: number;       // 固定为 100，表示完成
  // 注意：complete 事件不需要 id，因为不需要增量更新
}

/** error 事件数据 */
export interface ErrorEventData {
  id: string;           // 消息ID
  error: string;
  code: number;
  progress: number;     // 错误发生时的进度
}

/** SSE 事件数据联合类型 */
export type SSEEventData = 
  | ThinkingEventData 
  | GeneratingEventData 
  | CodeBlockEventData 
  | MessageEventData 
  | CompleteEventData 
  | ErrorEventData;

/** SSE 事件 */
export interface SSEEvent<T extends SSEEventData = SSEEventData> {
  event: SSEEventType;
  data: T;
}

// ==================== 素材管理接口相关类型 ====================

/** 素材类型 */
export type AssetType = 
  | 'image' 
  | 'audio' 
  | 'sprite' 
  | 'other';

/** 素材信息 */
export interface AssetInfo {
  id: number;
  name: string;
  type: AssetType;
  url: string;
  thumbnail?: string;    // 图片类型才有
  size: number;          // 文件大小（字节）
  width?: number;        // 图片宽度
  height?: number;       // 图片高度
  duration?: number;     // 音频时长（秒）
  format: string;        // 文件格式
  createdAt: number;     // 创建时间戳
}

/** 获取素材列表响应 */
export interface GetAssetsResponse {
  gameId: number;
  version: number;
  assets: AssetInfo[];
  totalSize: number;
  totalCount: number;
  assetsByType: {
    image: number;
    audio: number;
    sprite: number;
    other: number;
  };
}

