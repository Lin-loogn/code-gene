// ========== 类型定义 ==========

export interface AnimationFrame {
  path: string;
  delay: number;
}

export interface AnimationConfig {
  name: string;
  displayName: string;
  frames: AnimationFrame[];
  loop: boolean;
}

// ========== 打Yawn动画 (yawning) - 独立完整动画 ==========

/** 打Yawn - Happy */
export const IDLE_YAWNING_HAPPY: AnimationConfig = {
  name: 'idleYawningHappy',
  displayName: '打哈欠(开心)',
  frames: Array.from({ length: 18 }, (_, i) => ({
    path: `IDEL/yawning/Happy/HappyYawn_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 打Yawn - Normal */
export const IDLE_YAWNING_NORMAL: AnimationConfig = {
  name: 'idleYawningNormal',
  displayName: '打哈欠(普通)',
  frames: Array.from({ length: 18 }, (_, i) => ({
    path: `IDEL/yawning/Nomal/NormalYawn_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 打Yawn - 状态不佳 */
export const IDLE_YAWNING_POOR: AnimationConfig = {
  name: 'idleYawningPoor',
  displayName: '打哈欠(状态不佳)',
  frames: Array.from({ length: 18 }, (_, i) => ({
    path: `IDEL/yawning/PoorCondition/PoorYawn_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

// ========== 打网球动画 (Tennis) - A+B+C 完整序列 ==========

/** 打网球 - Happy（A+B+C，只取第一个B） */
export const IDLE_TENNIS_HAPPY: AnimationConfig = {
  name: 'idleTennisHappy',
  displayName: '打网球(开心)',
  frames: [
    // A - 开始（9帧）
    ...Array.from({ length: 9 }, (_, i) => ({
      path: `IDEL/Tennis/Happy/A/HappyA_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（24帧，只取第一个B）
    ...Array.from({ length: 24 }, (_, i) => ({
      path: `IDEL/Tennis/Happy/B/HappyB_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（12帧）
    ...Array.from({ length: 12 }, (_, i) => {
      const delay = i === 2 ? 500 : 125;
      return {
        path: `IDEL/Tennis/Happy/C/HappyC_${String(i).padStart(3, '0')}_${delay}.png`,
        delay
      };
    }),
  ],
  loop: false,
};

/** 打网球 - Normal（A+B+C，只取第一个B） */
export const IDLE_TENNIS_NORMAL: AnimationConfig = {
  name: 'idleTennisNormal',
  displayName: '打网球(普通)',
  frames: [
    // A - 开始（9帧）
    ...Array.from({ length: 9 }, (_, i) => ({
      path: `IDEL/Tennis/Nomal/A/NormalA_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（8帧，只取第一个B）
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `IDEL/Tennis/Nomal/B/Normal1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（12帧）
    ...Array.from({ length: 12 }, (_, i) => {
      const delay = i === 2 ? 500 : 125;
      return {
        path: `IDEL/Tennis/Nomal/C/NormalC_${String(i).padStart(3, '0')}_${delay}.png`,
        delay
      };
    }),
  ],
  loop: false,
};



// ========== Squat动画 (Squat) - A+B+C 完整序列 ==========

/** Squat - Happy（A+C，B没有） */
export const IDLE_SQUAT_HAPPY: AnimationConfig = {
  name: 'idleSquatHappy',
  displayName: '蹲下(开心)',
  frames: [
    // A - 开始（17帧）
    ...Array.from({ length: 17 }, (_, i) => {
      const delays = [125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 250, 125, 375, 125, 125, 125, 500];
      return {
        path: `IDEL/Squat/A_Happy/HappySquat_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C - 结束（8帧）
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `IDEL/Squat/C_Happy/000${i + 1}.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** Squat - Normal（A+B+C，B只取第一个变体） */
export const IDLE_SQUAT_NORMAL: AnimationConfig = {
  name: 'idleSquatNormal',
  displayName: '蹲下(普通)',
  frames: [
    // A - 开始（6帧）
    ...Array.from({ length: 6 }, (_, i) => {
      const delays = [125, 125, 125, 125, 125, 250];
      return {
        path: `IDEL/Squat/A_Nomal/Squat_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // B - Loop（8帧，只取第一个变体）
    ...Array.from({ length: 8 }, (_, i) => {
      const delays = [1000, 125, 125, 125, 125, 875, 250, 375];
      return {
        path: `IDEL/Squat/B_Nomal/1/SquatLeftBlinkLoop1_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C - 结束（5帧）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `IDEL/Squat/C_Nomal/Squat_${i}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** Squat - 状态不佳（A+B+C，B只取第一个变体） */
export const IDLE_SQUAT_POOR: AnimationConfig = {
  name: 'idleSquatPoor',
  displayName: '蹲下(状态不佳)',
  frames: [
    // A - 开始（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `IDEL/Squat/A_PoorCondition/SadSquat1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（10帧，只取第一个变体）
    ...Array.from({ length: 10 }, (_, i) => {
      const delays = [125, 125, 125, 250, 125, 375, 125, 125, 125, 500];
      return {
        path: `IDEL/Squat/B_PoorCondition/1/SadSquat1_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C - 结束（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `IDEL/Squat/C_PoorCondition/C_PoorCondition_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 喵叫动画 (Meow) - 独立动画变体 ==========

/** 喵叫 - Happy1 */
export const IDLE_MEOW_HAPPY_1: AnimationConfig = {
  name: 'idleMeowHappy1',
  displayName: '喵叫(开心1)',
  frames: Array.from({ length: 20 }, (_, i) => {
    const delay = i === 6 ? 500 : 125;
    return {
      path: `IDEL/Meow/Happy/1/Happy1_${String(i).padStart(3, '0')}_${delay}.png`,
      delay
    };
  }),
  loop: false,
};

/** 喵叫 - Happy2 */
export const IDLE_MEOW_HAPPY_2: AnimationConfig = {
  name: 'idleMeowHappy2',
  displayName: '喵叫(开心2)',
  frames: Array.from({ length: 20 }, (_, i) => {
    const delay = i === 6 ? 500 : 125;
    return {
      path: `IDEL/Meow/Happy/2/Happy2_${String(i).padStart(3, '0')}_${delay}.png`,
      delay
    };
  }),
  loop: false,
};

/** 喵叫 - Happy3 */
export const IDLE_MEOW_HAPPY_3: AnimationConfig = {
  name: 'idleMeowHappy3',
  displayName: '喵叫(开心3)',
  frames: Array.from({ length: 17 }, (_, i) => {
    const delays = [125, 125, 125, 125, 125, 125, 500, 125, 125, 125, 500, 125, 125, 125, 125, 125, 125];
    return {
      path: `IDEL/Meow/Happy/3/Happy3_${String(i).padStart(3, '0')}_${delays[i]}.png`,
      delay: delays[i]
    };
  }),
  loop: false,
};

/** 喵叫 - Normal1 */
export const IDLE_MEOW_NORMAL_1: AnimationConfig = {
  name: 'idleMeowNormal1',
  displayName: '喵叫(普通1)',
  frames: Array.from({ length: 17 }, (_, i) => {
    const delays = [125, 125, 125, 125, 125, 125, 500, 125, 125, 125, 125, 125, 500, 125, 125, 125, 125];
    return {
      path: `IDEL/Meow/Nomal/1/Normal1_${String(i).padStart(3, '0')}_${delays[i]}.png`,
      delay: delays[i]
    };
  }),
  loop: false,
};

/** 喵叫 - Normal2 */
export const IDLE_MEOW_NORMAL_2: AnimationConfig = {
  name: 'idleMeowNormal2',
  displayName: '喵叫(普通2)',
  frames: Array.from({ length: 16 }, (_, i) => {
    const delays = [125, 125, 125, 125, 125, 125, 500, 125, 125, 125, 125, 625, 125, 125, 125, 125];
    return {
      path: `IDEL/Meow/Nomal/2/Normal2_${String(i).padStart(3, '0')}_${delays[i]}.png`,
      delay: delays[i]
    };
  }),
  loop: false,
};

/** 喵叫 - Normal3 */
export const IDLE_MEOW_NORMAL_3: AnimationConfig = {
  name: 'idleMeowNormal3',
  displayName: '喵叫(普通3)',
  frames: Array.from({ length: 16 }, (_, i) => {
    const delays = [125, 125, 125, 125, 125, 125, 500, 125, 125, 125, 125, 625, 125, 125, 125, 125];
    return {
      path: `IDEL/Meow/Nomal/3/Normal3_${String(i).padStart(3, '0')}_${delays[i]}.png`,
      delay: delays[i]
    };
  }),
  loop: false,
};

/** 喵叫 - 状态不佳1 */
export const IDLE_MEOW_POOR_1: AnimationConfig = {
  name: 'idleMeowPoor1',
  displayName: '喵叫(状态不佳1)',
  frames: Array.from({ length: 16 }, (_, i) => {
    const delays = [125, 125, 250, 125, 125, 250, 125, 125, 375, 125, 500, 125, 125, 125, 125, 125];
    return {
      path: `IDEL/Meow/PoorCondition/1/Unhappy1_${String(i).padStart(3, '0')}_${delays[i]}.png`,
      delay: delays[i]
    };
  }),
  loop: false,
};

/** 喵叫 - 状态不佳2 */
export const IDLE_MEOW_POOR_2: AnimationConfig = {
  name: 'idleMeowPoor2',
  displayName: '喵叫(状态不佳2)',
  frames: Array.from({ length: 13 }, (_, i) => {
    const delays = [125, 125, 250, 500, 125, 125, 375, 125, 625, 125, 125, 125, 125];
    return {
      path: `IDEL/Meow/PoorCondition/2/Unhappy2_${String(i).padStart(3, '0')}_${delays[i]}.png`,
      delay: delays[i]
    };
  }),
  loop: false,
};


// ========== 吹泡泡动画 (Bubbles) - A+B+C 完整序列 ==========

/** 吹泡泡（A+B+C，只取第一个B） */
export const IDLE_BUBBLES: AnimationConfig = {
  name: 'idleBubbles',
  displayName: '吹泡泡',
  frames: [
    // A - 开始（12帧）
    ...Array.from({ length: 12 }, (_, i) => ({
      path: `IDEL/Bubbles/A/A_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（24帧，只取第一个B）
    ...Array.from({ length: 24 }, (_, i) => ({
      path: `IDEL/Bubbles/B/B_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（8帧）
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `IDEL/Bubbles/C/C_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 无聊/Snore动画 (Boring) - A+B+C 完整序列 ==========

/** Snore - Normal（A+B+C） */
export const IDLE_BORING: AnimationConfig = {
  name: 'idleBoring',
  displayName: '打呼噜(无聊)',
  frames: [
    // A - 开始（1帧）
    { path: 'IDEL/Boring/A_Nomal/Boring_000_125.png', delay: 125 },
    // B - Loop（10帧）
    ...Array.from({ length: 10 }, (_, i) => {
      const delays = [125, 375, 250, 250, 250, 250, 500, 250, 250, 250];
      return {
        path: `IDEL/Boring/B_Nomal/Snore_${String(i + 1).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C - 结束（1帧）
    { path: 'IDEL/Boring/C_Nomal/Boring_010_125.png', delay: 125 },
  ],
  loop: false,
};

// ========== 侧身动画 (aside) - A+B+C 完整序列 ==========

/** 侧身 - Happy（A+B+C，只取第一个B） */
export const IDLE_ASIDE_HAPPY: AnimationConfig = {
  name: 'idleAsideHappy',
  displayName: '侧身(开心)',
  frames: [
    // A - 开始（5帧）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `IDEL/aside/Happy/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（7帧，只取第一个B）
    ...Array.from({ length: 7 }, (_, i) => {
      const delays = [125, 500, 125, 125, 125, 125, 1125];
      return {
        path: `IDEL/aside/Happy/B/_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C - 结束（3帧）
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `IDEL/aside/Happy/C/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 侧身 - Normal（A+B+C，只取第一个B） */
export const IDLE_ASIDE_NORMAL: AnimationConfig = {
  name: 'idleAsideNormal',
  displayName: '侧身(普通)',
  frames: [
    // A - 开始（1帧）
    { path: 'IDEL/aside/Nomal/A/_000_125.png', delay: 125 },
    // B - Loop（10帧，只取第一个B）
    ...Array.from({ length: 10 }, (_, i) => ({
      path: `IDEL/aside/Nomal/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（1帧）
    { path: 'IDEL/aside/Nomal/C/_000_125.png', delay: 125 },
  ],
  loop: false,
};

/** 侧身 - 状态不佳（A+B+C，只取第一个B） */
export const IDLE_ASIDE_POOR: AnimationConfig = {
  name: 'idleAsidePoor',
  displayName: '侧身(状态不佳)',
  frames: [
    // A - 开始（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `IDEL/aside/PoorCondition/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（5帧，只取第一个B）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `IDEL/aside/PoorCondition/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `IDEL/aside/PoorCondition/C/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 害ShyLook动画 (meowlook) - 独立完整动画 ==========

/** 害ShyLook - Happy */
export const IDLE_MEOWLOOK_HAPPY: AnimationConfig = {
  name: 'idleMeowlookHappy',
  displayName: '害羞看(开心)',
  frames: Array.from({ length: 30 }, (_, i) => ({
    path: `IDEL/meowlook/Happy/HappyShyLook_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 害ShyLook - Normal */
export const IDLE_MEOWLOOK_NORMAL: AnimationConfig = {
  name: 'idleMeowlookNormal',
  displayName: '害羞看(普通)',
  frames: Array.from({ length: 30 }, (_, i) => ({
    path: `IDEL/meowlook/Nomal/NormalShyLook_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 害ShyLook - 状态不佳 */
export const IDLE_MEOWLOOK_POOR: AnimationConfig = {
  name: 'idleMeowlookPoor',
  displayName: '害羞看(状态不佳)',
  frames: Array.from({ length: 30 }, (_, i) => ({
    path: `IDEL/meowlook/PoorCondition/UnhappyShyLook_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

// ========== SelfAmusement动画 (amusement_B) - 独立完整动画 ==========

/** SelfAmusement */
export const IDLE_AMUSEMENT: AnimationConfig = {
  name: 'idleAmusement',
  displayName: '自娱自乐',
  frames: Array.from({ length: 11 }, (_, i) => ({
    path: `IDEL/amusement_B/SelfAmusement_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

// 导出待机动画集合
export const IDLE_ANIMATIONS: Record<string, AnimationConfig> = {
  // 打Yawn（3个）
  idleYawningHappy: IDLE_YAWNING_HAPPY,
  idleYawningNormal: IDLE_YAWNING_NORMAL,
  idleYawningPoor: IDLE_YAWNING_POOR,
  
  // 打网球（2个，A+B+C）
  idleTennisHappy: IDLE_TENNIS_HAPPY,
  idleTennisNormal: IDLE_TENNIS_NORMAL,
  
  // Squat（3个，A+B+C）
  idleSquatHappy: IDLE_SQUAT_HAPPY,
  idleSquatNormal: IDLE_SQUAT_NORMAL,
  idleSquatPoor: IDLE_SQUAT_POOR,
  
  // 喵叫（6个变体）
  idleMeowHappy1: IDLE_MEOW_HAPPY_1,
  idleMeowHappy2: IDLE_MEOW_HAPPY_2,
  idleMeowHappy3: IDLE_MEOW_HAPPY_3,
  idleMeowNormal1: IDLE_MEOW_NORMAL_1,
  idleMeowNormal2: IDLE_MEOW_NORMAL_2,
  idleMeowNormal3: IDLE_MEOW_NORMAL_3,
  
  // 吹泡泡（1个，A+B+C）
  idleBubbles: IDLE_BUBBLES,
  
  // Snore（1个，A+B+C）
  idleBoring: IDLE_BORING,
  
  // 侧身（3个，A+B+C）
  idleAsideHappy: IDLE_ASIDE_HAPPY,
  idleAsideNormal: IDLE_ASIDE_NORMAL,
  idleAsidePoor: IDLE_ASIDE_POOR,
  
  // 害ShyLook（3个）
  idleMeowlookHappy: IDLE_MEOWLOOK_HAPPY,
  idleMeowlookNormal: IDLE_MEOWLOOK_NORMAL,
  idleMeowlookPoor: IDLE_MEOWLOOK_POOR,
  
  // SelfAmusement（1个）
  idleAmusement: IDLE_AMUSEMENT,
};

// 导出待机动画键列表（用于随机选择）
export const IDLE_ANIMATION_KEYS = Object.keys(IDLE_ANIMATIONS);
