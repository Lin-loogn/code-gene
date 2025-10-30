/**
 * 吉祥物动画系统 - 类型定义
 * 
 * 定义了整个动画系统所需的所有TypeScript类型和接口
 */

// ==================== 基础枚举类型 ====================

/**
 * 情绪状态
 */
export type Emotion = 'Happy' | 'Normal' | 'Poor' | 'Ill';

/**
 * 页面场景
 */
export type Scene = 'home' | 'select' | 'config' | 'development' | 'play';

/**
 * 动作类型
 */
export type Action = 
  | 'idle'        // 待机
  | 'speaking'    // 说话
  | 'thinking'    // 思考
  | 'working'     // 工作
  | 'celebrating' // 庆祝
  | 'interacting' // 互动
  | 'moving'      // 移动
  | 'resting';    // 休息

/**
 * 动画优先级
 */
export type Priority = 'urgent' | 'high' | 'medium' | 'low';

/**
 * 动画类别（对应素材文件夹）
 */
export type AnimationCategory =
  | 'StartUP'
  | 'Default'
  | 'IDEL'
  | 'Think'
  | 'WORK'
  | 'MOVE'
  | 'Say'
  | 'Music'
  | 'Eat'
  | 'Drink'
  | 'Sleep'
  | 'Touch_Head'
  | 'Touch_Body'
  | 'Pinch'
  | 'Raise'
  | 'Gift'
  | 'LevelUP'
  | 'State'
  | 'Switch'
  | 'Shutdown'
  | 'BDay';

/**
 * 性格类型
 */
export type PersonalityType = 'gamer' | 'scholar' | 'artist' | 'foodie' | 'balanced';

// ==================== 动画相关接口 ====================

/**
 * 单帧数据
 */
export interface FrameData {
  /** 帧序号 */
  index: number;
  /** 图片路径 */
  path: string;
  /** 延迟时间(ms) */
  delay: number;
  /** 图片对象（加载后） */
  image?: HTMLImageElement;
}

/**
 * 动画配置
 */
export interface AnimationConfig {
  /** 动画唯一ID */
  id: string;
  /** 动画名称 */
  name: string;
  /** 动画类别 */
  category: AnimationCategory;
  /** 子类别（如 IDEL/aside、WORK/Study） */
  subcategory?: string;
  /** 情绪状态 */
  emotion: Emotion;
  /** 帧数据数组 */
  frames: FrameData[];
  /** 是否循环播放 */
  loop: boolean;
  /** 优先级 */
  priority: Priority;
  /** 总时长(ms) */
  duration: number;
  /** 播放速度倍率 (1.0为正常速度) */
  speed?: number;
}

/**
 * 动画播放选项
 */
export interface AnimationPlayOptions {
  /** 是否循环 */
  loop?: boolean;
  /** 播放速度倍率 */
  speed?: number;
  /** 播放完成回调 */
  onComplete?: () => void;
  /** 每帧回调 */
  onFrame?: (frameIndex: number) => void;
  /** 是否立即打断当前动画 */
  interrupt?: boolean;
}

// ==================== 状态管理接口 ====================

/**
 * 吉祥物状态
 */
export interface MascotState {
  /** 当前场景 */
  currentScene: Scene;
  /** 当前情绪 */
  currentEmotion: Emotion;
  /** 当前动作 */
  currentAction: Action;
  /** 当前播放的动画ID */
  currentAnimationId: string | null;
  /** 是否正在互动 */
  isInteracting: boolean;
  /** 情绪值 (0-100) */
  emotionValue: number;
  /** 上次互动时间戳 */
  lastInteraction: number;
  /** 无操作时间(秒) */
  idleTime: number;
  /** 性格类型 */
  personality: PersonalityType;
  /** 行为历史（最近10个） */
  behaviorHistory: string[];
}

/**
 * 吉祥物Store接口
 */
export interface MascotStore extends MascotState {
  // 状态更新方法
  setScene: (scene: Scene) => void;
  setEmotion: (emotion: Emotion) => void;
  setAction: (action: Action) => void;
  setCurrentAnimation: (animationId: string | null) => void;
  setInteracting: (isInteracting: boolean) => void;
  updateEmotionValue: (delta: number) => void;
  recordInteraction: () => void;
  incrementIdleTime: () => void;
  resetIdleTime: () => void;
  setPersonality: (personality: PersonalityType) => void;
  addBehaviorHistory: (behavior: string) => void;
  
  // 复合操作
  reset: () => void;
}

// ==================== 自主行为系统接口 ====================

/**
 * 活动池类型
 */
export type ActivityPool = 'poolA' | 'poolB' | 'poolC';

/**
 * 自主行为配置
 */
export interface AutoBehaviorConfig {
  /** 行为ID */
  id: string;
  /** 行为名称 */
  name: string;
  /** 动画ID */
  animationId: string;
  /** 时长(秒) */
  duration: number;
  /** 台词 */
  dialogue?: string;
  /** 基础概率 (0-1) */
  baseProbability: number;
  /** 所属活动池 */
  pool: ActivityPool;
  /** 行为分类（用于性格匹配） */
  behaviorType?: 'play' | 'study' | 'art' | 'eat' | 'rest';
}

/**
 * 行为链规则
 */
export interface BehaviorChainRule {
  /** 前置行为ID */
  after: string;
  /** 后续行为概率调整 */
  nextProbability: {
    [behaviorId: string]: number;
  };
}

/**
 * 时间行为配置
 */
export interface TimeBasedBehavior {
  /** 时间范围 (HH:MM-HH:MM) */
  timeRange: string;
  /** 偏好的行为ID列表 */
  preferredBehaviors: string[];
  /** 特殊台词 */
  specialDialogue?: string;
}

// ==================== 互动系统接口 ====================

/**
 * 互动类型
 */
export type InteractionType = 
  | 'click'       // 单击
  | 'doubleClick' // 双击
  | 'longPress'   // 长按
  | 'hover'       // 悬停
  | 'drag';       // 拖拽

/**
 * 互动配置
 */
export interface InteractionConfig {
  /** 互动类型 */
  type: InteractionType;
  /** 触发区域 (head/body/foot) */
  region?: 'head' | 'body' | 'foot';
  /** 触发的动画ID */
  animationId: string;
  /** 台词 */
  dialogue?: string;
  /** 冷却时间(ms) */
  cooldown?: number;
}

// ==================== 对话系统接口 ====================

/**
 * 对话消息
 */
export interface DialogueMessage {
  /** 消息内容 */
  content: string;
  /** 显示时长(ms)，不设置则根据内容长度自动计算 */
  duration?: number;
  /** 是否有打字效果 */
  typewriter?: boolean;
}

// ==================== 动画加载器接口 ====================

/**
 * 动画加载器配置
 */
export interface AnimationLoaderConfig {
  /** 素材根目录路径 */
  basePath: string;
  /** 是否启用缓存 */
  enableCache?: boolean;
  /** 预加载动画ID列表 */
  preloadAnimations?: string[];
}

/**
 * 文件名解析结果
 */
export interface ParsedFileName {
  /** 名称部分 */
  name: string;
  /** 帧序号 */
  frameIndex: number;
  /** 延迟时间(ms) */
  delay: number;
}

// ==================== 组件Props接口 ====================

/**
 * MascotAnimator组件Props
 */
export interface MascotAnimatorProps {
  /** 当前场景 */
  scene: Scene;
  /** 当前情绪 */
  emotion?: Emotion;
  /** 初始动画ID */
  initialAnimation?: string;
  /** 宽度 */
  width?: number;
  /** 高度 */
  height?: number;
  /** 是否可交互 */
  interactable?: boolean;
  /** 类名 */
  className?: string;
  /** 点击回调 */
  onClick?: () => void;
}

// ==================== 工具类型 ====================

/**
 * 动画过渡配置
 */
export interface TransitionConfig {
  /** 源动画ID */
  from: string;
  /** 目标动画ID */
  to: string;
  /** 过渡动画ID（可选） */
  transitionAnimation?: string;
  /** 过渡时长(ms) */
  duration: number;
}

/**
 * 彩蛋配置
 */
export interface EasterEggConfig {
  /** 彩蛋ID */
  id: string;
  /** 彩蛋名称 */
  name: string;
  /** 动画序列 */
  animationSequence: string[];
  /** 台词 */
  dialogue: string;
  /** 触发条件 */
  trigger: {
    type: 'date' | 'time' | 'random' | 'achievement';
    condition: any;
  };
  /** 触发概率 (0-1) */
  probability: number;
}

/**
 * 成就配置
 */
export interface AchievementConfig {
  /** 成就ID */
  id: string;
  /** 成就名称 */
  name: string;
  /** 成就描述 */
  description: string;
  /** 触发条件 */
  condition: {
    type: 'games_created' | 'days_used' | 'interactions' | 'custom';
    value: number;
  };
  /** 奖励动画ID */
  rewardAnimationId: string;
  /** 奖励台词 */
  rewardDialogue: string;
}

