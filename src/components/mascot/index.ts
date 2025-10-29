/**
 * 吉祥物动画系统 - 统一导出
 */

// 核心组件
export { default as EnhancedMascot } from './EnhancedMascot';
export { FixedMascotPanel } from './FixedMascotPanel';

// 类型定义
export type {
  Emotion,
  Scene,
  Action,
  Priority,
  AnimationCategory,
  PersonalityType,
  FrameData,
  AnimationConfig,
  AnimationPlayOptions,
  MascotState,
  MascotStore,
  ActivityPool,
  AutoBehaviorConfig,
  BehaviorChainRule,
  TimeBasedBehavior,
  InteractionType,
  InteractionConfig,
  DialogueMessage,
  ParsedFileName,
  MascotAnimatorProps,
  TransitionConfig,
  EasterEggConfig,
  AchievementConfig,
} from './types';

// 动画配置
export * from './animations';
