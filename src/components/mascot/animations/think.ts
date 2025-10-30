import type { AnimationConfig } from './idle';

// ========== 完整思考动画（A+B+C，只取第一个B变体） ==========

/** 思考 - Happy（A:开始思考 + B:思考中 + C:停止思考） */
export const THINK_HAPPY: AnimationConfig = {
  name: 'thinkHappy',
  displayName: '思考(开心)',
  frames: [
    // A - 开始思考（2帧）
    // 注意：Happy状态的A是A_2文件夹
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `Think/Happy/A_2/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - 思考中（9帧，只取第一个B变体）
    ...Array.from({ length: 9 }, (_, i) => ({
      path: `Think/Happy/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 停止思考（2帧）
    // 注意：Happy状态的C是C_2文件夹
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `Think/Happy/C_2/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 思考 - Normal（A:开始思考 + B:思考中 + C:停止思考） */
export const THINK_NORMAL: AnimationConfig = {
  name: 'thinkNormal',
  displayName: '思考(普通)',
  frames: [
    // A - 开始思考（2帧）
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `Think/Nomal/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - 思考中（9帧，只取第一个B变体）
    ...Array.from({ length: 9 }, (_, i) => ({
      path: `Think/Nomal/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 停止思考（2帧）
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `Think/Nomal/C/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 思考 - 状态不佳（A:开始思考 + B:思考中 + C:停止思考） */
export const THINK_POOR: AnimationConfig = {
  name: 'thinkPoor',
  displayName: '思考(状态不佳)',
  frames: [
    // A - 开始思考（2帧）
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `Think/PoorCondition/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - 思考中（9帧，只取第一个B变体）
    ...Array.from({ length: 9 }, (_, i) => ({
      path: `Think/PoorCondition/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 停止思考（2帧）
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `Think/PoorCondition/C/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 独立思考Loop动画（仅B段，用于持续思考状态） ==========

/** 思考Loop - Happy1（仅B段Loop） */
export const THINK_LOOP_HAPPY_1: AnimationConfig = {
  name: 'thinkLoopHappy1',
  displayName: '思考循环(开心1)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/Happy/B/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 思考Loop - Happy2（仅B段Loop） */
export const THINK_LOOP_HAPPY_2: AnimationConfig = {
  name: 'thinkLoopHappy2',
  displayName: '思考循环(开心2)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/Happy/B_2/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 思考Loop - Happy3（仅B段Loop） */
export const THINK_LOOP_HAPPY_3: AnimationConfig = {
  name: 'thinkLoopHappy3',
  displayName: '思考循环(开心3)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/Happy/B_3/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 思考Loop - Happy4（仅B段Loop） */
export const THINK_LOOP_HAPPY_4: AnimationConfig = {
  name: 'thinkLoopHappy4',
  displayName: '思考循环(开心4)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/Happy/B_4/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 思考Loop - Happy5（仅B段Loop） */
export const THINK_LOOP_HAPPY_5: AnimationConfig = {
  name: 'thinkLoopHappy5',
  displayName: '思考循环(开心5)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/Happy/B_5/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 思考Loop - Normal1（仅B段Loop） */
export const THINK_LOOP_NORMAL_1: AnimationConfig = {
  name: 'thinkLoopNormal1',
  displayName: '思考循环(普通1)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/Nomal/B/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 思考Loop - Normal2（仅B段Loop） */
export const THINK_LOOP_NORMAL_2: AnimationConfig = {
  name: 'thinkLoopNormal2',
  displayName: '思考循环(普通2)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/Nomal/B_2/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 思考Loop - Normal3（仅B段Loop） */
export const THINK_LOOP_NORMAL_3: AnimationConfig = {
  name: 'thinkLoopNormal3',
  displayName: '思考循环(普通3)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/Nomal/B_3/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 思考Loop - Normal4（仅B段Loop） */
export const THINK_LOOP_NORMAL_4: AnimationConfig = {
  name: 'thinkLoopNormal4',
  displayName: '思考循环(普通4)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/Nomal/B_4/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 思考Loop - Normal5（仅B段Loop） */
export const THINK_LOOP_NORMAL_5: AnimationConfig = {
  name: 'thinkLoopNormal5',
  displayName: '思考循环(普通5)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/Nomal/B_5/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 思考Loop - 状态不佳1（仅B段Loop） */
export const THINK_LOOP_POOR_1: AnimationConfig = {
  name: 'thinkLoopPoor1',
  displayName: '思考循环(状态不佳1)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/PoorCondition/B/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 思考Loop - 状态不佳2（仅B段Loop） */
export const THINK_LOOP_POOR_2: AnimationConfig = {
  name: 'thinkLoopPoor2',
  displayName: '思考循环(状态不佳2)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/PoorCondition/B_2/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 思考Loop - 状态不佳3（仅B段Loop） */
export const THINK_LOOP_POOR_3: AnimationConfig = {
  name: 'thinkLoopPoor3',
  displayName: '思考循环(状态不佳3)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/PoorCondition/B_3/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 思考Loop - 状态不佳4（仅B段Loop） */
export const THINK_LOOP_POOR_4: AnimationConfig = {
  name: 'thinkLoopPoor4',
  displayName: '思考循环(状态不佳4)',
  frames: Array.from({ length: 9 }, (_, i) => ({
    path: `Think/PoorCondition/B_4/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

// 导出思考动画集合
export const THINK_ANIMATIONS: Record<string, AnimationConfig> = {
  // 完整思考动画（A+B+C）
  thinkHappy: THINK_HAPPY,
  thinkNormal: THINK_NORMAL,
  thinkPoor: THINK_POOR,
  
  // 独立思考Loop（仅B段，提供多个变体供随机选择）
  thinkLoopHappy1: THINK_LOOP_HAPPY_1,
  thinkLoopHappy2: THINK_LOOP_HAPPY_2,
  thinkLoopHappy3: THINK_LOOP_HAPPY_3,
  thinkLoopHappy4: THINK_LOOP_HAPPY_4,
  thinkLoopHappy5: THINK_LOOP_HAPPY_5,
  
  thinkLoopNormal1: THINK_LOOP_NORMAL_1,
  thinkLoopNormal2: THINK_LOOP_NORMAL_2,
  thinkLoopNormal3: THINK_LOOP_NORMAL_3,
  thinkLoopNormal4: THINK_LOOP_NORMAL_4,
  thinkLoopNormal5: THINK_LOOP_NORMAL_5,
  
  thinkLoopPoor1: THINK_LOOP_POOR_1,
  thinkLoopPoor2: THINK_LOOP_POOR_2,
  thinkLoopPoor3: THINK_LOOP_POOR_3,
  thinkLoopPoor4: THINK_LOOP_POOR_4,
};
