import type { AnimationConfig } from './idle';

// ========== StartupAnim (StartUP) ==========

/** 启动 - Happy1 */
export const STARTUP_HAPPY_1: AnimationConfig = {
  name: 'startupHappy1',
  displayName: '启动(开心1)',
  frames: Array.from({ length: 13 }, (_, i) => ({
    path: `StartUP/Happy/StartupAnim_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 启动 - Happy2 */
export const STARTUP_HAPPY_2: AnimationConfig = {
  name: 'startupHappy2',
  displayName: '启动(开心2)',
  frames: Array.from({ length: 10 }, (_, i) => ({
    path: `StartUP/Happy_1/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 启动 - Normal */
export const STARTUP_NORMAL: AnimationConfig = {
  name: 'startupNormal',
  displayName: '启动(普通)',
  frames: Array.from({ length: 14 }, (_, i) => ({
    path: `StartUP/Nomal/StartupAnim2_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 启动 - Ill */
export const STARTUP_ILL: AnimationConfig = {
  name: 'startupIll',
  displayName: '启动(生病)',
  frames: [
    ...Array.from({ length: 13 }, (_, i) => ({
      path: `StartUP/Ill/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'StartUP/Ill/_013_625.png', delay: 625 },
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `StartUP/Ill/_${String(i + 14).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 启动 - 状态不佳 */
export const STARTUP_POOR: AnimationConfig = {
  name: 'startupPoor',
  displayName: '启动(状态不佳)',
  frames: Array.from({ length: 18 }, (_, i) => ({
    path: `StartUP/PoorCondition/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

// 导出StartupAnim集合
export const STARTUP_ANIMATIONS: Record<string, AnimationConfig> = {
  startupHappy1: STARTUP_HAPPY_1,
  startupHappy2: STARTUP_HAPPY_2,
  startupNormal: STARTUP_NORMAL,
  startupIll: STARTUP_ILL,
  startupPoor: STARTUP_POOR,
};
