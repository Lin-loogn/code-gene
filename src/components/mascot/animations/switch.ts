import type { AnimationConfig } from './idle';

// ========== 向下切换 (Down) - 情绪变差的过渡 ==========

/** 向下切换 - Happy */
export const SWITCH_DOWN_HAPPY: AnimationConfig = {
  name: 'switchDownHappy',
  displayName: '向下切换(开心)',
  frames: [
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `Switch/Down/Happy/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Down/Happy/_002_250.png', delay: 250 },
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `Switch/Down/Happy/_${String(i + 3).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Down/Happy/_010_250.png', delay: 250 },
  ],
  loop: false,
};

/** 向下切换 - Normal */
export const SWITCH_DOWN_NORMAL: AnimationConfig = {
  name: 'switchDownNormal',
  displayName: '向下切换(普通)',
  frames: [
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `Switch/Down/Nomal/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Down/Nomal/_007_625.png', delay: 625 },
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Switch/Down/Nomal/_${String(i + 8).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 向下切换 - 状态不佳 */
export const SWITCH_DOWN_POOR: AnimationConfig = {
  name: 'switchDownPoor',
  displayName: '向下切换(状态不佳)',
  frames: [
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `Switch/Down/PoorCondition/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Down/PoorCondition/_007_375.png', delay: 375 },
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Switch/Down/PoorCondition/_${String(i + 8).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Down/PoorCondition/_011_375.png', delay: 375 },
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `Switch/Down/PoorCondition/_${String(i + 12).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 向上切换 (Up) - 情绪变好的过渡 ==========

/** 向上切换 - Normal */
export const SWITCH_UP_NORMAL: AnimationConfig = {
  name: 'switchUpNormal',
  displayName: '向上切换(普通)',
  frames: [
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `Switch/Up/Nomal/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Up/Nomal/_005_375.png', delay: 375 },
    { path: 'Switch/Up/Nomal/_006_125.png', delay: 125 },
    { path: 'Switch/Up/Nomal/_007_250.png', delay: 250 },
    { path: 'Switch/Up/Nomal/_008_625.png', delay: 625 },
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Switch/Up/Nomal/_${String(i + 9).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 向上切换 - 状态不佳 */
export const SWITCH_UP_POOR: AnimationConfig = {
  name: 'switchUpPoor',
  displayName: '向上切换(状态不佳)',
  frames: [
    { path: 'Switch/Up/PoorCondition/Supplement_000_125.png', delay: 125 },
    { path: 'Switch/Up/PoorCondition/Supplement_001_125.png', delay: 125 },
    { path: 'Switch/Up/PoorCondition/Supplement_002_250.png', delay: 250 },
    ...Array.from({ length: 7 }, (_, i) => ({  
      path: `Switch/Up/PoorCondition/Supplement_${String(i + 3).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Up/PoorCondition/Supplement_010_250.png', delay: 250 },  
  ],
  loop: false,
};

/** 向上切换 - Ill */
export const SWITCH_UP_ILL: AnimationConfig = {
  name: 'switchUpIll',
  displayName: '向上切换(生病)',
  frames: [
    { path: 'Switch/Up/Ill/_000_500.png', delay: 500 },
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `Switch/Up/Ill/_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Up/Ill/_003_250.png', delay: 250 },
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Switch/Up/Ill/_${String(i + 4).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `Switch/Up/Ill/Timeline 1_${String(i + 7).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 饥饿切换 (Hunger) - 饥饿状态的过渡 ==========

/** 饥饿切换 - Happy */
export const SWITCH_HUNGER_HAPPY: AnimationConfig = {
  name: 'switchHungerHappy',
  displayName: '饥饿切换(开心)',
  frames: [
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Switch/Hunger/Happy/HE_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    ...Array.from({ length: 9 }, (_, i) => ({
      path: `Switch/Hunger/Happy/Hunger_${String(i + 4).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 饥饿切换 - Normal */
export const SWITCH_HUNGER_NORMAL: AnimationConfig = {
  name: 'switchHungerNormal',
  displayName: '饥饿切换(普通)',
  frames: [
    ...Array.from({ length: 10 }, (_, i) => ({
      path: `Switch/Hunger/Nomal/E_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    ...Array.from({ length: 9 }, (_, i) => ({
      path: `Switch/Hunger/Nomal/Nomal_${String(i + 10).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 饥饿切换 - 状态不佳 */
export const SWITCH_HUNGER_POOR: AnimationConfig = {
  name: 'switchHungerPoor',
  displayName: '饥饿切换(状态不佳)',
  frames: Array.from({ length: 19 }, (_, i) => ({
    path: `Switch/Hunger/PoorCondition/SE_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

// ========== 口渴切换 (Thirsty) - 口渴状态的过渡 ==========

/** 口渴切换 - Normal */
export const SWITCH_THIRSTY_NORMAL: AnimationConfig = {
  name: 'switchThirstyNormal',
  displayName: '口渴切换(普通)',
  frames: [
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Switch/Thirsty/Nomal/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Thirsty/Nomal/_003_500.png', delay: 500 },
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `Switch/Thirsty/Nomal/_${String(i + 4).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Thirsty/Nomal/_006_375.png', delay: 375 },
    { path: 'Switch/Thirsty/Nomal/_007_125.png', delay: 125 },
    { path: 'Switch/Thirsty/Nomal/_008_750.png', delay: 750 },
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Switch/Thirsty/Nomal/_${String(i + 9).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Thirsty/Nomal/_012_250.png', delay: 250 },
  ],
  loop: false,
};

/** 口渴切换 - 状态不佳 */
export const SWITCH_THIRSTY_POOR: AnimationConfig = {
  name: 'switchThirstyPoor',
  displayName: '口渴切换(状态不佳)',
  frames: [
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Switch/Thirsty/PoorCondition/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Thirsty/PoorCondition/_004_375.png', delay: 375 },
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `Switch/Thirsty/PoorCondition/_${String(i + 5).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Thirsty/PoorCondition/_007_375.png', delay: 375 },
    { path: 'Switch/Thirsty/PoorCondition/_008_125.png', delay: 125 },
    { path: 'Switch/Thirsty/PoorCondition/_009_750.png', delay: 750 },
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Switch/Thirsty/PoorCondition/_${String(i + 10).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Switch/Thirsty/PoorCondition/_013_250.png', delay: 250 },
  ],
  loop: false,
};

// 导出切换动画集合
export const SWITCH_ANIMATIONS: Record<string, AnimationConfig> = {
  // 向下切换（情绪变差）
  switchDownHappy: SWITCH_DOWN_HAPPY,
  switchDownNormal: SWITCH_DOWN_NORMAL,
  switchDownPoor: SWITCH_DOWN_POOR,
  
  // 向上切换（情绪变好）
  switchUpNormal: SWITCH_UP_NORMAL,
  switchUpPoor: SWITCH_UP_POOR,
  switchUpIll: SWITCH_UP_ILL,
  
  // 饥饿切换
  switchHungerHappy: SWITCH_HUNGER_HAPPY,
  switchHungerNormal: SWITCH_HUNGER_NORMAL,
  switchHungerPoor: SWITCH_HUNGER_POOR,
  
  // 口渴切换
  switchThirstyNormal: SWITCH_THIRSTY_NORMAL,
  switchThirstyPoor: SWITCH_THIRSTY_POOR,
};
