import type { AnimationConfig } from './idle';

// ========== 关闭动画第一组 ==========

/** 关闭 - 开心1 */
export const SHUTDOWN_HAPPY_1: AnimationConfig = {
  name: 'shutdownHappy1',
  displayName: '关闭(开心1)',
  frames: Array.from({ length: 15 }, (_, i) => ({
    path: `Shutdown/Happy_1/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 关闭 - 普通1 */
export const SHUTDOWN_NORMAL_1: AnimationConfig = {
  name: 'shutdownNormal1',
  displayName: '关闭(普通1)',
  frames: Array.from({ length: 12 }, (_, i) => ({
    path: `Shutdown/Nomal_1/结束动画表情2_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 关闭 - 普通2 */
export const SHUTDOWN_NORMAL_2: AnimationConfig = {
  name: 'shutdownNormal2',
  displayName: '关闭(普通2)',
  frames: Array.from({ length: 12 }, (_, i) => ({
    path: `Shutdown/Nomal_2/结束动画_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 关闭 - 状态不佳 */
export const SHUTDOWN_POOR: AnimationConfig = {
  name: 'shutdownPoor',
  displayName: '关闭(状态不佳)',
  frames: Array.from({ length: 13 }, (_, i) => ({
    path: `Shutdown/PoorCondition/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 关闭 - 生病 */
export const SHUTDOWN_ILL: AnimationConfig = {
  name: 'shutdownIll',
  displayName: '关闭(生病)',
  frames: [
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `Shutdown/Ill/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Shutdown/Ill/_005_625.png', delay: 625 },
    ...Array.from({ length: 13 }, (_, i) => ({
      path: `Shutdown/Ill/_${String(i + 6).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 关闭动画第二组（长版本） ==========

/** 关闭2 - 开心 */
export const SHUTDOWN_2_HAPPY: AnimationConfig = {
  name: 'shutdown2Happy',
  displayName: '关闭2(开心)',
  frames: Array.from({ length: 33 }, (_, i) => ({
    path: `Shutdown/2/Happy/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 关闭2 - 普通 */
export const SHUTDOWN_2_NORMAL: AnimationConfig = {
  name: 'shutdown2Normal',
  displayName: '关闭2(普通)',
  frames: Array.from({ length: 33 }, (_, i) => ({
    path: `Shutdown/2/Nomal/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 关闭2 - 状态不佳 */
export const SHUTDOWN_2_POOR: AnimationConfig = {
  name: 'shutdown2Poor',
  displayName: '关闭2(状态不佳)',
  frames: Array.from({ length: 33 }, (_, i) => ({
    path: `Shutdown/2/PoorCondition/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

// 导出关闭动画集合
export const SHUTDOWN_ANIMATIONS: Record<string, AnimationConfig> = {
  // 关闭动画第一组（短版本）
  shutdownHappy1: SHUTDOWN_HAPPY_1,
  shutdownNormal1: SHUTDOWN_NORMAL_1,
  shutdownNormal2: SHUTDOWN_NORMAL_2,
  shutdownPoor: SHUTDOWN_POOR,
  shutdownIll: SHUTDOWN_ILL,
  
  // 关闭动画第二组（长版本）
  shutdown2Happy: SHUTDOWN_2_HAPPY,
  shutdown2Normal: SHUTDOWN_2_NORMAL,
  shutdown2Poor: SHUTDOWN_2_POOR,
};

