/**
 * 吉祥物动画触发器
 * 单一职责：提供各个页面触发动画状态的工具函数
 * 
 * 使用示例：
 * ```typescript
 * import { triggerDialogProgress, triggerGameGenerated } from '@/utils/mascotAnimationTriggers';
 * 
 * // 在聊天消息变化时
 * triggerDialogProgress();
 * 
 * // 在游戏生成完成时
 * triggerGameGenerated();
 * ```
 */

import { useMascotAnimationStore } from '@/store/useMascotAnimationStore';

// ========== 获取 Store（非 Hook 环境） ==========

/** 获取动画状态 Store（用于非组件环境） */
const getAnimationStore = () => useMascotAnimationStore.getState();

// ========== 各个场景的动画触发函数 ==========

/**
 * 触发器1：页面切换时的快速位移
 * 使用场景：在 GlobalMascot 中页面切换时调用
 */
export const triggerQuickMove = () => {
  console.log('[动画触发] 页面切换 - 快速位移');
  getAnimationStore().setState('quickMove');
};

/**
 * 触发器2：聚焦产生的快速位移
 * 使用场景：在 GameDevelopmentPage 聚焦变化时调用
 */
export const triggerFocusMove = () => {
  console.log('[动画触发] 聚焦变化 - 快速位移');
  getAnimationStore().setState('focusMove');
};

/**
 * 触发器3：对话中间过程
 * 使用场景：在 ChatPanel 中每次消息变化时调用
 */
export const triggerDialogProgress = () => {
  console.log('[动画触发] 对话中间过程');
  getAnimationStore().setState('dialogProgress');
};

/**
 * 触发器4：游戏生成/改变完成
 * 使用场景：在接收到后端游戏代码返回时调用
 */
export const triggerGameGenerated = () => {
  console.log('[动画触发] 游戏生成完成');
  getAnimationStore().setState('gameGenerated');
};

/**
 * 触发器5：游戏开始/重启
 * 使用场景：在 GamePlayPage 游戏开始时调用
 */
export const triggerGameStart = () => {
  console.log('[动画触发] 游戏开始');
  getAnimationStore().setState('gameStart');
};

/**
 * 触发器6：游戏游玩中（默认状态）
 * 使用场景：游戏开始动画播放完自动进入此状态，也可手动调用
 */
export const triggerGamePlaying = () => {
  console.log('[动画触发] 游戏游玩中');
  getAnimationStore().setState('gamePlaying');
};

/**
 * 触发器7：游戏死亡
 * 使用场景：在游戏中角色死亡时调用
 * 
 * TODO: 需要在游戏运行逻辑中集成
 */
export const triggerGameDeath = () => {
  console.log('[动画触发] 游戏死亡');
  getAnimationStore().setState('gameDeath');
};

/**
 * 触发器8：游戏胜利
 * 使用场景：在游戏胜利时调用
 * 
 * TODO: 需要在游戏运行逻辑中集成
 */
export const triggerGameVictory = () => {
  console.log('[动画触发] 游戏胜利');
  getAnimationStore().setState('gameVictory');
};

/**
 * 触发器9：用户输入开始
 * 使用场景：在 ChatPanel 的输入框 onFocus 时调用
 */
export const triggerUserTyping = () => {
  console.log('[动画触发] 用户输入');
  getAnimationStore().setState('userTyping');
};

/**
 * 触发器10：用户输入结束（回到默认状态）
 * 使用场景：在 ChatPanel 的输入框 onBlur 时调用
 */
export const triggerUserTypingEnd = () => {
  console.log('[动画触发] 用户输入结束 - 回到默认');
  getAnimationStore().setState('default');
};

/**
 * 触发器11：回到默认状态
 * 使用场景：任何需要回到默认待机动画的地方
 */
export const triggerDefault = () => {
  console.log('[动画触发] 回到默认状态');
  getAnimationStore().setState('default');
};

// ========== Hook 版本（用于组件内部） ==========

/**
 * Hook：获取动画状态触发器
 * 使用场景：在 React 组件中使用
 * 
 * @example
 * ```typescript
 * const AnimationTriggers = useMascotAnimationTriggers();
 * 
 * const handleSubmit = () => {
 *   AnimationTriggers.triggerDialogProgress();
 * };
 * ```
 */
export const useMascotAnimationTriggers = () => {
  const setState = useMascotAnimationStore((state) => state.setState);
  
  return {
    triggerQuickMove: () => setState('quickMove'),
    triggerFocusMove: () => setState('focusMove'),
    triggerDialogProgress: () => setState('dialogProgress'),
    triggerGameGenerated: () => setState('gameGenerated'),
    triggerGameStart: () => setState('gameStart'),
    triggerGamePlaying: () => setState('gamePlaying'),
    triggerGameDeath: () => setState('gameDeath'),
    triggerGameVictory: () => setState('gameVictory'),
    triggerUserTyping: () => setState('userTyping'),
    triggerUserTypingEnd: () => setState('default'),
    triggerDefault: () => setState('default'),
  };
};

