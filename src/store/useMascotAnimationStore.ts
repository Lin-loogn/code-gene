/**
 * 吉祥物动画状态管理
 * 单一职责：管理吉祥物的动画状态和播放逻辑
 */

import { create } from 'zustand';

// ========== 动画状态枚举 ==========

/** 吉祥物动画状态 */
export type MascotAnimationState = 
  | 'default'              // 1. 默认（多姿态）
  | 'dragging'             // 2. 被拖动时
  | 'dragged'              // 2. 拖动完成
  | 'moving'               // 3. 默认状态下位移（暂不实现）
  | 'quickMove'            // 4. 快速位移（页面切换）
  | 'focusMove'            // 4. 快速位移（聚焦产生）
  | 'dialogProgress'       // 5. 对话中间过程
  | 'gameGenerated'        // 6. 游戏生成/改变完成
  | 'gameStart'            // 7. 游戏开始/重启
  | 'gameRestart'          // 7.5. 游戏重启按钮点击
  | 'gamePlaying'          // 8. 游戏游玩中
  | 'gameDeath'            // 9. 游戏死亡
  | 'gameVictory'          // 10. 游戏胜利
  | 'userTyping'           // 11. 用户输入
  | 'userSent'             // 11.5. 用户发送消息后思考
  | 'sleeping'             // 12. 睡觉状态
  | 'click';               // 13. 单击时

/** 动画播放模式 */
export type AnimationPlayMode = 'loop' | 'once';

/** 动画状态配置 */
interface AnimationStateConfig {
  /** 状态名称 */
  state: MascotAnimationState;
  /** 播放模式：loop=循环播放, once=播放一次后进入nextState */
  playMode: AnimationPlayMode;
  /** 循环动画列表（随机选择一个播放） */
  loopAnimations?: string[];
  /** 主动画名称（优先使用） */
  mainAnimation?: string;
  /** 过渡动画（状态切换时先播放） */
  transitionAnimation?: string;
  /** 循环时长（毫秒），仅loop模式有效 */
  loopDuration?: number;
  /** once模式下动画播放完后的下一个状态 */
  nextState?: MascotAnimationState;
}

// ========== 动画状态配置表 ==========

/** 所有状态的动画配置 */
export const ANIMATION_STATE_CONFIGS: Record<MascotAnimationState, AnimationStateConfig> = {
  // 1. 默认（多姿态）- 特殊处理：循环10秒后播放非循环待机动画
  default: {
    state: 'default',
    playMode: 'loop',
    loopAnimations: [
      'defaultHappy1',
      'defaultHappy2',
      'defaultHappy3',
      'defaultNormal1',
      'defaultNormal2',
      'defaultNormal3',
    ],
    loopDuration: 10000, // 10秒后切换到待机动画
  },
  
  // 2. 被拖动时 - 循环播放提起动画
  dragging: {
    state: 'dragging',
    playMode: 'loop',
    mainAnimation: 'raiseDynamicHappy',
  },
  
  // 2. 拖动完成 - 播放一次静态提起动画
  dragged: {
    state: 'dragged',
    playMode: 'once',
    mainAnimation: 'raiseStaticHappy',
    nextState: 'default',
  },
  
  // 3. 默认状态下位移（暂不实现）
  moving: {
    state: 'moving',
    playMode: 'once',
    nextState: 'default',
  },
  
  // 4. 快速位移（页面切换）- 随机选择启动动画
  quickMove: {
    state: 'quickMove',
    playMode: 'once',
    loopAnimations: ['startupHappy1', 'startupHappy2'],
    nextState: 'default',
  },
  
  // 4. 快速位移（聚焦产生）
  focusMove: {
    state: 'focusMove',
    playMode: 'once',
    loopAnimations: ['startupHappy1', 'startupHappy2'], // 随机播放其中一个
    nextState: 'default',
  },
  
  // 5. 对话中间过程 - 先闪光后循环学习
  dialogProgress: {
    state: 'dialogProgress',
    playMode: 'loop',
    transitionAnimation: 'sayShining',
    mainAnimation: 'workStudyTwoLoopHappy',
  },
  
  // 6. 游戏生成完成 - 播放升级动画
  gameGenerated: {
    state: 'gameGenerated',
    playMode: 'once',
    mainAnimation: 'levelupHappy',
    nextState: 'default',
  },
  
  // 7. 游戏开始/重启
  gameStart: {
    state: 'gameStart',
    playMode: 'once',
    mainAnimation: 'touchBodyHappyTurn',
    nextState: 'gamePlaying',
  },
  
  // 7.5. 游戏重启按钮点击 - 播放一次触摸身体转身动画
  gameRestart: {
    state: 'gameRestart',
    playMode: 'once',
    mainAnimation: 'touchBodyHappyTurn',
    nextState: 'default',
  },
  
  // 8. 游戏游玩中 - 循环播放游戏动画
  gamePlaying: {
    state: 'gamePlaying',
    playMode: 'loop',
    mainAnimation: 'workPlayLoopHappy',
  },
  
  // 9. 游戏死亡 - 播放思考动画
  gameDeath: {
    state: 'gameDeath',
    playMode: 'once',
    mainAnimation: 'thinkHappy',
    nextState: 'gamePlaying',
  },
  
  // 10. 游戏胜利
  gameVictory: {
    state: 'gameVictory',
    playMode: 'once',
    mainAnimation: 'bdayComplete',
    nextState: 'default',
  },
  
  // 11. 用户输入 - 循环写作动画
  userTyping: {
    state: 'userTyping',
    playMode: 'loop',
    mainAnimation: 'workWriteLoopHappy',
  },
  
  // 11.5. 用户发送消息后思考 - 播放一次思考动画后进入对话中间过程
  userSent: {
    state: 'userSent',
    playMode: 'once',
    mainAnimation: 'thinkHappy',
    nextState: 'dialogProgress',
  },
  
  // 12. 睡觉状态 - 先入睡动画后循环睡眠
  sleeping: {
    state: 'sleeping',
    playMode: 'loop',
    transitionAnimation: 'sleepHappy',
    mainAnimation: 'sleepLoopHappy',
  },
  
  // 13. 单击时 - 播放触摸头部动画
  click: {
    state: 'click',
    playMode: 'once',
    loopAnimations: ['touchHeadHappy', 'touchHeadNormal'], // 随机播放其中一个
    nextState: 'default',
  },
};

// ========== 待机动画列表（状态1使用） ==========

/** 非循环待机动画（不包含状态不佳的） */
export const IDLE_ONCE_ANIMATIONS = [
  // 打哈欠
  'idleYawningHappy',
  'idleYawningNormal',
  // 打网球
  'idleTennisHappy',
  'idleTennisNormal',
  // 蹲下
  'idleSquatHappy',
  'idleSquatNormal',
  // 喵叫
  'idleMeowHappy1',
  'idleMeowHappy2',
  'idleMeowHappy3',
  'idleMeowNormal1',
  'idleMeowNormal2',
  'idleMeowNormal3',
  // 吹泡泡
  'idleBubbles',
  // 打呼噜
  'idleBoring',
  // 侧身
  'idleAsideHappy',
  'idleAsideNormal',
  // 害羞看
  'idleMeowlookHappy',
  'idleMeowlookNormal',
  // 自娱自乐
  'idleAmusement',
];

// ========== Store 接口定义 ==========

interface MascotAnimationStore {
  /** 当前动画状态 */
  currentState: MascotAnimationState;
  
  /** 当前播放的动画key */
  currentAnimation: string | null;
  
  /** 是否正在播放过渡动画 */
  isPlayingTransition: boolean;
  
  /** 上次用户操作时间（用于睡眠检测） */
  lastActivityTime: number;
  
  /** 睡眠检测定时器ID */
  sleepTimerId: NodeJS.Timeout | null;
  
  /** 默认状态的循环计数器（用于5秒切换逻辑） */
  defaultLoopCounter: number;
  
  // ========== Actions ==========
  
  /** 设置动画状态 */
  setState: (state: MascotAnimationState) => void;
  
  /** 强制设置动画状态（用于单击等强制交互） */
  forceSetState: (state: MascotAnimationState) => void;
  
  /** 设置当前播放的动画 */
  setCurrentAnimation: (animation: string | null) => void;
  
  /** 设置是否正在播放过渡动画 */
  setIsPlayingTransition: (isPlaying: boolean) => void;
  
  /** 记录用户活动（用于睡眠检测） */
  recordActivity: () => void;
  
  /** 启动睡眠检测 */
  startSleepDetection: () => void;
  
  /** 停止睡眠检测 */
  stopSleepDetection: () => void;
  
  /** 从睡眠状态唤醒 */
  wakeUp: () => void;
  
  /** 获取当前状态的动画配置 */
  getCurrentConfig: () => AnimationStateConfig;
  
  /** 获取随机的循环动画 */
  getRandomLoopAnimation: () => string | null;
  
  /** 获取随机的待机动画 */
  getRandomIdleAnimation: () => string;
  
  /** 增加默认状态循环计数 */
  incrementDefaultLoopCounter: () => void;
  
  /** 重置默认状态循环计数 */
  resetDefaultLoopCounter: () => void;
}

// ========== Store 创建 ==========

export const useMascotAnimationStore = create<MascotAnimationStore>((set, get) => ({
  // 初始状态
  currentState: 'default',
  currentAnimation: null,
  isPlayingTransition: false,
  lastActivityTime: Date.now(),
  sleepTimerId: null,
  defaultLoopCounter: 0,
  
  // 设置动画状态
  setState: (state: MascotAnimationState) => {
    const current = get().currentState;
    console.log(`[动画状态] setState调用: ${current} -> ${state}`);
    if (current === state) {
      console.log(`[动画状态] 状态未变化，跳过: ${state}`);
      return;
    }
    console.log(`[动画状态] 状态切换: ${current} -> ${state}`);
    set({ 
      currentState: state, 
      isPlayingTransition: false,
      defaultLoopCounter: 0, // 切换状态时重置计数器
    });
  },
  
  // 强制设置动画状态（用于单击等强制交互）
  forceSetState: (state: MascotAnimationState) => {
    const current = get().currentState;
    console.log(`[动画状态] 强制setState调用: ${current} -> ${state}`);
    console.log(`[动画状态] 强制状态切换: ${current} -> ${state}`);
    set({ 
      currentState: state, 
      isPlayingTransition: false,
      defaultLoopCounter: 0, // 切换状态时重置计数器
    });
  },
  
  // 设置当前播放的动画
  setCurrentAnimation: (animation: string | null) => {
    set({ currentAnimation: animation });
  },
  
  // 设置是否正在播放过渡动画
  setIsPlayingTransition: (isPlaying: boolean) => {
    set({ isPlayingTransition: isPlaying });
  },
  
  // 记录用户活动
  recordActivity: () => {
    const now = Date.now();
    set({ lastActivityTime: now });
    
    // 如果正在睡觉，唤醒
    const { currentState, wakeUp } = get();
    if (currentState === 'sleeping') {
      wakeUp();
    }
  },
  
  // 启动睡眠检测（5分钟无操作进入睡眠）
  startSleepDetection: () => {
    const { sleepTimerId, stopSleepDetection } = get();
    
    // 先清除旧的定时器
    if (sleepTimerId) {
      stopSleepDetection();
    }
    
    // 每30秒检测一次
    const timerId = setInterval(() => {
      const { lastActivityTime, currentState, setState } = get();
      const now = Date.now();
      const inactiveTime = now - lastActivityTime;
      const FIVE_MINUTES = 5 * 60 * 1000;
      
      // 如果超过5分钟无操作且不在睡眠状态，进入睡眠
      if (inactiveTime >= FIVE_MINUTES && currentState !== 'sleeping') {
        console.log('[睡眠检测] 5分钟无操作，进入睡眠状态');
        setState('sleeping');
      }
    }, 30000); // 每30秒检测一次
    
    set({ sleepTimerId: timerId });
  },
  
  // 停止睡眠检测
  stopSleepDetection: () => {
    const { sleepTimerId } = get();
    if (sleepTimerId) {
      clearInterval(sleepTimerId);
      set({ sleepTimerId: null });
    }
  },
  
  // 从睡眠状态唤醒
  wakeUp: () => {
    console.log('[睡眠检测] 用户活动，唤醒');
    set({ 
      currentState: 'default',
      lastActivityTime: Date.now(),
      defaultLoopCounter: 0,
    });
  },
  
  // 获取当前状态的动画配置
  getCurrentConfig: () => {
    const { currentState } = get();
    return ANIMATION_STATE_CONFIGS[currentState];
  },
  
  // 获取随机的循环动画
  getRandomLoopAnimation: () => {
    const config = get().getCurrentConfig();
    const { loopAnimations } = config;
    
    if (!loopAnimations || loopAnimations.length === 0) {
      return null;
    }
    
    const randomIndex = Math.floor(Math.random() * loopAnimations.length);
    return loopAnimations[randomIndex];
  },
  
  // 获取随机的待机动画
  getRandomIdleAnimation: () => {
    const randomIndex = Math.floor(Math.random() * IDLE_ONCE_ANIMATIONS.length);
    return IDLE_ONCE_ANIMATIONS[randomIndex];
  },
  
  // 增加默认状态循环计数
  incrementDefaultLoopCounter: () => {
    set((state) => ({ defaultLoopCounter: state.defaultLoopCounter + 1 }));
  },
  
  // 重置默认状态循环计数
  resetDefaultLoopCounter: () => {
    set({ defaultLoopCounter: 0 });
  },
}));
