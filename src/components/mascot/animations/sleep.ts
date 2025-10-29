import type { AnimationConfig } from './idle';

// ========== 完整睡眠动画（A+B+C） ==========

/** 睡眠 - 开心（A:躺下 + B:睡觉循环 + C:起床） */
export const SLEEP_HAPPY: AnimationConfig = {
  name: 'sleepHappy',
  displayName: '睡眠(开心)',
  frames: [
    // A - 躺下（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Sleep/A_Happy/happysleep_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - 睡觉循环（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Sleep/B_Happy/happysleep_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 起床（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `Sleep/C_Happy/happysleep_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 睡眠 - 普通（A:躺下 + B:睡觉循环 + C:起床） */
export const SLEEP_NORMAL: AnimationConfig = {
  name: 'sleepNormal',
  displayName: '睡眠(普通)',
  frames: [
    // A - 躺下（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Sleep/A_Nomal/躺下_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - 睡觉循环（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Sleep/B_Nomal/睡觉循环_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 起床（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `Sleep/C_Nomal/起床_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 睡眠 - 状态不佳（A:躺下 + B:睡觉循环 + C:起床） */
export const SLEEP_POOR: AnimationConfig = {
  name: 'sleepPoor',
  displayName: '睡眠(状态不佳)',
  frames: [
    // A - 躺下（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Sleep/A_PoorCondition/时间轴 1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - 睡觉循环（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Sleep/B_PoorCondition/时间轴 1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 起床（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `Sleep/C_PoorCondition/时间轴 1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 独立睡眠循环动画（仅B段，用于持续睡眠状态） ==========

/** 睡觉循环 - 开心（仅B段循环） */
export const SLEEP_LOOP_HAPPY: AnimationConfig = {
  name: 'sleepLoopHappy',
  displayName: '睡觉循环(开心)',
  frames: Array.from({ length: 6 }, (_, i) => ({
    path: `Sleep/B_Happy/happysleep_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 睡觉循环 - 普通（仅B段循环） */
export const SLEEP_LOOP_NORMAL: AnimationConfig = {
  name: 'sleepLoopNormal',
  displayName: '睡觉循环(普通)',
  frames: Array.from({ length: 6 }, (_, i) => ({
    path: `Sleep/B_Nomal/睡觉循环_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 睡觉循环 - 状态不佳（仅B段循环） */
export const SLEEP_LOOP_POOR: AnimationConfig = {
  name: 'sleepLoopPoor',
  displayName: '睡觉循环(状态不佳)',
  frames: Array.from({ length: 6 }, (_, i) => ({
    path: `Sleep/B_PoorCondition/时间轴 1_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 睡觉循环 - 生病（仅B段循环） */
export const SLEEP_LOOP_ILL: AnimationConfig = {
  name: 'sleepLoopIll',
  displayName: '睡觉循环(生病)',
  frames: Array.from({ length: 6 }, (_, i) => ({
    path: `Sleep/B_ill/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

// 导出睡眠动画集合
export const SLEEP_ANIMATIONS: Record<string, AnimationConfig> = {
  // 完整睡眠动画（A+B+C）
  sleepHappy: SLEEP_HAPPY,
  sleepNormal: SLEEP_NORMAL,
  sleepPoor: SLEEP_POOR,
  
  // 独立睡眠循环（仅B段，用于持续睡眠状态）
  sleepLoopHappy: SLEEP_LOOP_HAPPY,
  sleepLoopNormal: SLEEP_LOOP_NORMAL,
  sleepLoopPoor: SLEEP_LOOP_POOR,
  sleepLoopIll: SLEEP_LOOP_ILL,
};
