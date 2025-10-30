import type { AnimationConfig } from './idle';

// ========== 完整睡眠动画（A+B+C） ==========

/** 睡眠 - Happy（A:LieDown + B:SleepLoop + C:WakeUp） */
export const SLEEP_HAPPY: AnimationConfig = {
  name: 'sleepHappy',
  displayName: '睡眠(开心)',
  frames: [
    // A - LieDown（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Sleep/A_Happy/happysleep_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - SleepLoop（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Sleep/B_Happy/happysleep_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - WakeUp（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `Sleep/C_Happy/happysleep_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 睡眠 - Normal（A:LieDown + B:SleepLoop + C:WakeUp） */
export const SLEEP_NORMAL: AnimationConfig = {
  name: 'sleepNormal',
  displayName: '睡眠(普通)',
  frames: [
    // A - LieDown（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Sleep/A_Nomal/LieDown_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - SleepLoop（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Sleep/B_Nomal/SleepLoop_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - WakeUp（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `Sleep/C_Nomal/WakeUp_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 睡眠 - 状态不佳（A:LieDown + B:SleepLoop + C:WakeUp） */
export const SLEEP_POOR: AnimationConfig = {
  name: 'sleepPoor',
  displayName: '睡眠(状态不佳)',
  frames: [
    // A - LieDown（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Sleep/A_PoorCondition/Timeline 1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - SleepLoop（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Sleep/B_PoorCondition/Timeline 1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - WakeUp（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `Sleep/C_PoorCondition/Timeline 1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 独立睡眠Loop动画（仅B段，用于持续睡眠状态） ==========

/** SleepLoop - Happy（仅B段Loop） */
export const SLEEP_LOOP_HAPPY: AnimationConfig = {
  name: 'sleepLoopHappy',
  displayName: '睡觉循环(开心)',
  frames: Array.from({ length: 6 }, (_, i) => ({
    path: `Sleep/B_Happy/happysleep_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** SleepLoop - Normal（仅B段Loop） */
export const SLEEP_LOOP_NORMAL: AnimationConfig = {
  name: 'sleepLoopNormal',
  displayName: '睡觉循环(普通)',
  frames: Array.from({ length: 6 }, (_, i) => ({
    path: `Sleep/B_Nomal/SleepLoop_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** SleepLoop - 状态不佳（仅B段Loop） */
export const SLEEP_LOOP_POOR: AnimationConfig = {
  name: 'sleepLoopPoor',
  displayName: '睡觉循环(状态不佳)',
  frames: Array.from({ length: 6 }, (_, i) => ({
    path: `Sleep/B_PoorCondition/Timeline 1_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** SleepLoop - Ill（仅B段Loop） */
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
  
  // 独立睡眠Loop（仅B段，用于持续睡眠状态）
  sleepLoopHappy: SLEEP_LOOP_HAPPY,
  sleepLoopNormal: SLEEP_LOOP_NORMAL,
  sleepLoopPoor: SLEEP_LOOP_POOR,
  sleepLoopIll: SLEEP_LOOP_ILL,
};
