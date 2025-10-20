/**
 * 游戏游玩相关类型定义
 */

// 游戏状态
export type GameState = 
  | 'loading'    // 加载中
  | 'ready'      // 准备开始
  | 'playing'    // 游戏中
  | 'paused'     // 已暂停
  | 'gameOver'   // 游戏结束
  | 'victory';   // 胜利

// 游戏类型
export type GameType = 
  | 'platformer'    // 平台跳跃
  | 'shooter'       // 射击游戏
  | 'puzzle'        // 益智游戏
  | 'racing'        // 赛车游戏
  | 'custom';       // 自定义游戏

// 吉祥物动画状态
export type MascotAnimation = 
  | 'idle'          // 待机（浮动+眨眼）
  | 'talking'       // 说话（嘴部动画）
  | 'cheering'      // 加油（挥手）
  | 'celebrating'   // 庆祝（跳跃+撒花）
  | 'sad';          // 失落（低头）

// 游戏数据
export interface GameData {
  score: number;
  lives: number;
  level: number;
  timeElapsed?: number;
  combo?: number;
}

// 游戏配置
export interface GameConfig {
  title: string;
  type: GameType;
  thumbnail?: string;
  controls?: string;
  description?: string;
}

// 对话气泡变体
export type DialogueVariant = 'default' | 'success' | 'warning' | 'info';

// 游戏控制
export interface GameControls {
  pause: boolean;
  muted: boolean;
  fullscreen: boolean;
}

