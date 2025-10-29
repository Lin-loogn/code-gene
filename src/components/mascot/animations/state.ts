import type { AnimationConfig } from './idle';

// ========== 状态一：坐下动画（A+B+C 完整序列） ==========

/** 坐下 - Happy（A:坐下 + B:坐着Loop + C:起身） */
export const STATE_SIT_HAPPY: AnimationConfig = {
  name: 'stateSitHappy',
  displayName: '坐下(开心)',
  frames: [
    // A - 坐下动作（7帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `State/StateONE/A_Happy/HappySitA_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'State/StateONE/A_Happy/HappySitA_006_250.png', delay: 250 },
    // B - 坐着Loop（6帧，只取第一个B变体）
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `State/StateONE/B_Happy/1/HappySitLoopB1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'State/StateONE/B_Happy/1/HappySitLoopB1_002_750.png', delay: 750 },
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `State/StateONE/B_Happy/1/HappySitLoopB1_${String(i + 3).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'State/StateONE/B_Happy/1/HappySitLoopB1_005_625.png', delay: 625 },
    // C - 起身动作（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `State/StateONE/C_Happy/StateONE_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 坐下 - Normal（A:坐下 + B:坐着Loop + C:起身） */
export const STATE_SIT_NORMAL: AnimationConfig = {
  name: 'stateSitNormal',
  displayName: '坐下(普通)',
  frames: [
    // A - 坐下动作（9帧）
    ...Array.from({ length: 9 }, (_, i) => ({
      path: `State/StateONE/A_Nomal/SitOnGround_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - 坐着Loop（9帧，只取第一个B变体）
    { path: 'State/StateONE/B_Nomal/1/SitGroundBlinkLoop_000_750.png', delay: 750 },
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `State/StateONE/B_Nomal/1/SitGroundBlinkLoop1_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'State/StateONE/B_Nomal/1/SitGroundBlinkLoop1_006_500.png', delay: 500 },
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `State/StateONE/B_Nomal/1/SitGroundBlinkLoop1_${String(i + 7).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 起身动作（5帧）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `State/StateONE/C_Nomal/StandUpFromSit_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 坐下 - 状态不佳（A:坐下 + B:坐着Loop + C:起身） */
export const STATE_SIT_POOR: AnimationConfig = {
  name: 'stateSitPoor',
  displayName: '坐下(状态不佳)',
  frames: [
    // A - 坐下动作（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `State/StateONE/A_PoorCondition/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - 坐着Loop（8帧）
    { path: 'State/StateONE/B_PoorCondition/_000_250.png', delay: 250 },
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `State/StateONE/B_PoorCondition/_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'State/StateONE/B_PoorCondition/_003_375.png', delay: 375 },
    { path: 'State/StateONE/B_PoorCondition/_004_125.png', delay: 125 },
    { path: 'State/StateONE/B_PoorCondition/_005_750.png', delay: 750 },
    { path: 'State/StateONE/B_PoorCondition/_006_125.png', delay: 125 },
    { path: 'State/StateONE/B_PoorCondition/_007_250.png', delay: 250 },
    // C - 起身动作（8帧）
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `State/StateONE/C_PoorCondition/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 状态二：LieDown动画（A+B+C 完整序列） ==========

/** LieDown - Happy（A:LieDown + B:LieLoop + C:起身） */
export const STATE_LIE_HAPPY: AnimationConfig = {
  name: 'stateLieHappy',
  displayName: '躺下(开心)',
  frames: [
    // A - LieDown动作（5帧）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `State/StateTWO/Happy/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - LieLoop（3帧，只取第一个B变体）
    { path: 'State/StateTWO/Happy/B/_000_875.png', delay: 875 },
    { path: 'State/StateTWO/Happy/B/_001_125.png', delay: 125 },
    { path: 'State/StateTWO/Happy/B/_002_500.png', delay: 500 },
    // C - 起身动作（3帧）
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `State/StateTWO/Happy/C/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** LieDown - Normal（A:LieDown + B:LieLoop + C:起身） */
export const STATE_LIE_NORMAL: AnimationConfig = {
  name: 'stateLieNormal',
  displayName: '躺下(普通)',
  frames: [
    // A - LieDown动作（8帧）
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `State/StateTWO/A_Nomal/SitToLieIdle_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - LieLoop（4帧）
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `State/StateTWO/B_Nomal/LieLoop_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'State/StateTWO/B_Nomal/LieLoop_003_1500.png', delay: 1500 },
    // C - 起身动作（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `State/StateTWO/C_Nomal/LieToStand_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** LieDown - 状态不佳（A:LieDown + B:LieLoop + C:起身） */
export const STATE_LIE_POOR: AnimationConfig = {
  name: 'stateLiePoor',
  displayName: '躺下(状态不佳)',
  frames: [
    // A - LieDown动作（5帧）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `State/StateTWO/PoorCondition/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - LieLoop（3帧，只取第一个B变体）
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `State/StateTWO/PoorCondition/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 起身动作（3帧）
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `State/StateTWO/PoorCondition/C/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 独立坐着Loop动画（仅B段，用于持续坐着状态） ==========

/** 坐着Loop - Happy（仅B段Loop） */
export const STATE_SIT_LOOP_HAPPY: AnimationConfig = {
  name: 'stateSitLoopHappy',
  displayName: '坐着循环(开心)',
  frames: [
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `State/StateONE/B_Happy/1/HappySitLoopB1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'State/StateONE/B_Happy/1/HappySitLoopB1_002_750.png', delay: 750 },
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `State/StateONE/B_Happy/1/HappySitLoopB1_${String(i + 3).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'State/StateONE/B_Happy/1/HappySitLoopB1_005_625.png', delay: 625 },
  ],
  loop: true,
};

/** 坐着Loop - Normal（仅B段Loop） */
export const STATE_SIT_LOOP_NORMAL: AnimationConfig = {
  name: 'stateSitLoopNormal',
  displayName: '坐着循环(普通)',
  frames: [
    { path: 'State/StateONE/B_Nomal/1/SitGroundBlinkLoop_000_750.png', delay: 750 },
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `State/StateONE/B_Nomal/1/SitGroundBlinkLoop1_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'State/StateONE/B_Nomal/1/SitGroundBlinkLoop1_006_500.png', delay: 500 },
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `State/StateONE/B_Nomal/1/SitGroundBlinkLoop1_${String(i + 7).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: true,
};

/** 坐着Loop - 状态不佳（仅B段Loop） */
export const STATE_SIT_LOOP_POOR: AnimationConfig = {
  name: 'stateSitLoopPoor',
  displayName: '坐着循环(状态不佳)',
  frames: [
    { path: 'State/StateONE/B_PoorCondition/_000_250.png', delay: 250 },
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `State/StateONE/B_PoorCondition/_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'State/StateONE/B_PoorCondition/_003_375.png', delay: 375 },
    { path: 'State/StateONE/B_PoorCondition/_004_125.png', delay: 125 },
    { path: 'State/StateONE/B_PoorCondition/_005_750.png', delay: 750 },
    { path: 'State/StateONE/B_PoorCondition/_006_125.png', delay: 125 },
    { path: 'State/StateONE/B_PoorCondition/_007_250.png', delay: 250 },
  ],
  loop: true,
};

// ========== 独立LieLoop动画（仅B段，用于持续躺着状态） ==========

/** LieLoop - Happy（仅B段Loop） */
export const STATE_LIE_LOOP_HAPPY: AnimationConfig = {
  name: 'stateLieLoopHappy',
  displayName: '躺循环(开心)',
  frames: [
    { path: 'State/StateTWO/Happy/B/_000_875.png', delay: 875 },
    { path: 'State/StateTWO/Happy/B/_001_125.png', delay: 125 },
    { path: 'State/StateTWO/Happy/B/_002_500.png', delay: 500 },
  ],
  loop: true,
};

/** LieLoop - Normal（仅B段Loop） */
export const STATE_LIE_LOOP_NORMAL: AnimationConfig = {
  name: 'stateLieLoopNormal',
  displayName: '躺循环(普通)',
  frames: [
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `State/StateTWO/B_Nomal/LieLoop_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'State/StateTWO/B_Nomal/LieLoop_003_1500.png', delay: 1500 },
  ],
  loop: true,
};

/** LieLoop - 状态不佳（仅B段Loop） */
export const STATE_LIE_LOOP_POOR: AnimationConfig = {
  name: 'stateLieLoopPoor',
  displayName: '躺循环(状态不佳)',
  frames: Array.from({ length: 3 }, (_, i) => ({
    path: `State/StateTWO/PoorCondition/B/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

// 导出状态动画集合
export const STATE_ANIMATIONS: Record<string, AnimationConfig> = {
  // 完整坐下动画（A+B+C）
  stateSitHappy: STATE_SIT_HAPPY,
  stateSitNormal: STATE_SIT_NORMAL,
  stateSitPoor: STATE_SIT_POOR,
  
  // 完整LieDown动画（A+B+C）
  stateLieHappy: STATE_LIE_HAPPY,
  stateLieNormal: STATE_LIE_NORMAL,
  stateLiePoor: STATE_LIE_POOR,
  
  // 独立坐着Loop（仅B段）
  stateSitLoopHappy: STATE_SIT_LOOP_HAPPY,
  stateSitLoopNormal: STATE_SIT_LOOP_NORMAL,
  stateSitLoopPoor: STATE_SIT_LOOP_POOR,
  
  // 独立LieLoop（仅B段）
  stateLieLoopHappy: STATE_LIE_LOOP_HAPPY,
  stateLieLoopNormal: STATE_LIE_LOOP_NORMAL,
  stateLieLoopPoor: STATE_LIE_LOOP_POOR,
};
