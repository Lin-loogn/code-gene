// 导出所有模块
export * from './idle';
export * from './default';
export * from './work';
export * from './music';
export * from './move';
export * from './touchHead';
export * from './touchBody';
export * from './pinch';
export * from './raise';
export * from './say';
export * from './sleep';
export * from './startup';
export * from './shutdown';
export * from './gift';
export * from './levelup';
export * from './think';
export * from './state';
export * from './switch';
export * from './bday';

// 导入各分类动画集合
import { IDLE_ANIMATIONS, IDLE_ANIMATION_KEYS } from './idle';
import { DEFAULT_ANIMATIONS } from './default';
import { WORK_ANIMATIONS } from './work';
import { MUSIC_ANIMATIONS } from './music';
import { MOVE_ANIMATIONS } from './move';
import { TOUCH_HEAD_ANIMATIONS } from './touchHead';
import { TOUCH_BODY_ANIMATIONS } from './touchBody';
import { PINCH_ANIMATIONS } from './pinch';
import { RAISE_ANIMATIONS } from './raise';
import { SAY_ANIMATIONS } from './say';
import { SLEEP_ANIMATIONS } from './sleep';
import { STARTUP_ANIMATIONS } from './startup';
import { SHUTDOWN_ANIMATIONS } from './shutdown';
import { GIFT_ANIMATIONS } from './gift';
import { LEVELUP_ANIMATIONS } from './levelup';
import { THINK_ANIMATIONS } from './think';
import { STATE_ANIMATIONS } from './state';
import { SWITCH_ANIMATIONS } from './switch';
import { BDAY_ANIMATIONS } from './bday';
import type { AnimationConfig } from './idle';

// 所有动画的统一集合
export const ALL_ANIMATIONS: Record<string, AnimationConfig> = {
  ...BDAY_ANIMATIONS,      
  ...TOUCH_HEAD_ANIMATIONS,
  ...TOUCH_BODY_ANIMATIONS,
  ...PINCH_ANIMATIONS,     
  ...RAISE_ANIMATIONS,     
  ...MOVE_ANIMATIONS,      
  ...MUSIC_ANIMATIONS,     
  ...THINK_ANIMATIONS,      
  ...STATE_ANIMATIONS,      
  ...IDLE_ANIMATIONS,       
  ...DEFAULT_ANIMATIONS,    
  ...WORK_ANIMATIONS,       
  ...SAY_ANIMATIONS,        
  ...STARTUP_ANIMATIONS,    
  ...SHUTDOWN_ANIMATIONS,   
  ...GIFT_ANIMATIONS,       
  ...LEVELUP_ANIMATIONS,    
  ...SWITCH_ANIMATIONS,     
  ...SLEEP_ANIMATIONS,      
};

// 导出待机动画键列表（用于随机选择）
export { IDLE_ANIMATION_KEYS };

// 导出类型
export type { AnimationConfig, AnimationFrame } from './idle';
