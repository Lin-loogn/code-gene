import type { AnimationConfig } from './idle';

// ========== 工作动画 (WORK) - 只包含开心状态 ==========

/** 毛笔/书法 - 开心（A:开始 + B:循环 + C:结束） */
export const WORK_CALLIGRAPHY_HAPPY: AnimationConfig = {
  name: 'workCalligraphyHappy',
  displayName: '毛笔书法(开心)',
  frames: [
    // A - 开始（30帧）
    ...Array.from({ length: 30 }, (_, i) => ({
      path: `WORK/Calligraphy/Happy/A/毛笔开心A_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - 循环（20帧）
    ...Array.from({ length: 20 }, (_, i) => ({
      path: `WORK/Calligraphy/Happy/B/毛笔开心B_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（25帧，分为两部分）
    ...Array.from({ length: 18 }, (_, i) => ({
      path: `WORK/Calligraphy/Happy/C/1毛笔开心_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `WORK/Calligraphy/Happy/C/2毛笔开心退出通用_${String(i + 18).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 学习2 - 开心（A:开始 + B:循环 + C:结束，无C段） */
export const WORK_STUDY_TWO_HAPPY: AnimationConfig = {
  name: 'workStudyTwoHappy',
  displayName: '学习2(开心)',
  frames: [
    // A - 开始（14帧）
    ...Array.from({ length: 14 }, (_, i) => ({
      path: `WORK/StudyTWO/Happy/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B_1 - 循环1（5帧）
    { path: 'WORK/StudyTWO/Happy/B_1/_000_625.png', delay: 625 },
    { path: 'WORK/StudyTWO/Happy/B_1/_001_125.png', delay: 125 },
    { path: 'WORK/StudyTWO/Happy/B_1/_002_125.png', delay: 125 },
    { path: 'WORK/StudyTWO/Happy/B_1/_003_125.png', delay: 125 },
    { path: 'WORK/StudyTWO/Happy/B_1/_004_250.png', delay: 250 },
  ],
  loop: false,
};

/** 工作写字 - 开心（A:开始 + B:循环 + C:结束） */
export const WORK_WRITE_HAPPY: AnimationConfig = {
  name: 'workWriteHappy',
  displayName: '工作写字(开心)',
  frames: [
    // A - 开始（10帧）
    ...Array.from({ length: 10 }, (_, i) => ({
      path: `WORK/WorkONE/Happy/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - 循环（10帧）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `WORK/WorkONE/Happy/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'WORK/WorkONE/Happy/B/_005_375.png', delay: 375 },
    { path: 'WORK/WorkONE/Happy/B/_006_250.png', delay: 250 },
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `WORK/WorkONE/Happy/B/_${String(i + 7).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（9帧）
    ...Array.from({ length: 9 }, (_, i) => ({
      path: `WORK/WorkONE/Happy/C/C_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 转笔 - 开心（WorkONE/B/Happy/1 转笔动画） */
export const WORK_SPIN_PEN_HAPPY: AnimationConfig = {
  name: 'workSpinPenHappy',
  displayName: '转笔(开心)',
  frames: [
    // 转笔开始（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `WORK/WorkONE/B/Happy/1/1开心转笔开始_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // 转笔循环1（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `WORK/WorkONE/B/Happy/1/2开心转笔_${String(i + 4).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // 转笔循环2（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `WORK/WorkONE/B/Happy/1/2开心转笔2_${String(i + 11).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // 转笔循环3（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `WORK/WorkONE/B/Happy/1/2开心转笔3_${String(i + 18).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // 转笔循环4（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `WORK/WorkONE/B/Happy/1/2开心转笔4_${String(i + 25).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // 转笔结束（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `WORK/WorkONE/B/Happy/1/3开心转笔结束_${String(i + 32).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 清洁 - 开心（A:开始 + B:循环 + C:结束） */
export const WORK_CLEAN_HAPPY: AnimationConfig = {
  name: 'workCleanHappy',
  displayName: '清洁(开心)',
  frames: [
    // A - 开始（5帧）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `WORK/WorkClean/Happy/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B_1 - 循环1（8帧）
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `WORK/WorkClean/Happy/B_1/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（8帧）
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `WORK/WorkClean/Happy/C/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 跳绳 - 开心（A:开始 + B:循环 + C:结束） */
export const WORK_ROPE_SKIPPING_HAPPY: AnimationConfig = {
  name: 'workRopeSkippingHappy',
  displayName: '跳绳(开心)',
  frames: [
    // A - 开始（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `WORK/RopeSkipping/Happy/A/跳绳开心A_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B/1 - 循环1（12帧）
    ...Array.from({ length: 12 }, (_, i) => ({
      path: `WORK/RopeSkipping/Happy/B/1/B1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（6帧，注意有两个_000文件）
    { path: 'WORK/RopeSkipping/Happy/C/跳绳开心_000_125.png', delay: 125 },
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `WORK/RopeSkipping/Happy/C/跳绳开心_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 移除对象 - 开心（A:开始 + B:循环 + C:结束） */
export const WORK_REMOVE_OBJECT_HAPPY: AnimationConfig = {
  name: 'workRemoveObjectHappy',
  displayName: '移除对象(开心)',
  frames: [
    // A - 开始（11帧）
    ...Array.from({ length: 11 }, (_, i) => ({
      path: `WORK/RemoveObject/Happy/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - 循环（10帧）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `WORK/RemoveObject/Happy/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'WORK/RemoveObject/Happy/B/_005_250.png', delay: 250 },
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `WORK/RemoveObject/Happy/B/_${String(i + 6).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'WORK/RemoveObject/Happy/B/_009_250.png', delay: 250 },
    // C - 结束（10帧）
    ...Array.from({ length: 10 }, (_, i) => ({
      path: `WORK/RemoveObject/Happy/C/C_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 玩耍 - 开心（A:开始 + B:循环 + C:结束） */
export const WORK_PLAY_HAPPY: AnimationConfig = {
  name: 'workPlayHappy',
  displayName: '玩耍(开心)',
  frames: [
    // A - 开始（15帧）
    ...Array.from({ length: 15 }, (_, i) => ({
      path: `WORK/PlayONE/Happy/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - 循环（8帧）
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `WORK/PlayONE/Happy/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（11帧）
    ...Array.from({ length: 11 }, (_, i) => ({
      path: `WORK/PlayONE/Happy/C/C_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 独立循环动画（只取B段循环） ==========

/** 毛笔循环 - 开心（仅B段循环） */
export const WORK_CALLIGRAPHY_LOOP_HAPPY: AnimationConfig = {
  name: 'workCalligraphyLoopHappy',
  displayName: '毛笔书法循环(开心)',
  frames: [
    ...Array.from({ length: 20 }, (_, i) => ({
      path: `WORK/Calligraphy/Happy/B/毛笔开心B_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: true,
};

/** 学习2循环 - 开心（仅B段循环） */
export const WORK_STUDY_TWO_LOOP_HAPPY: AnimationConfig = {
  name: 'workStudyTwoLoopHappy',
  displayName: '学习2循环(开心)',
  frames: [
    { path: 'WORK/StudyTWO/Happy/B_1/_000_625.png', delay: 625 },
    { path: 'WORK/StudyTWO/Happy/B_1/_001_125.png', delay: 125 },
    { path: 'WORK/StudyTWO/Happy/B_1/_002_125.png', delay: 125 },
    { path: 'WORK/StudyTWO/Happy/B_1/_003_125.png', delay: 125 },
    { path: 'WORK/StudyTWO/Happy/B_1/_004_250.png', delay: 250 },
  ],
  loop: true,
};

/** 工作写字循环 - 开心（仅B段循环） */
export const WORK_WRITE_LOOP_HAPPY: AnimationConfig = {
  name: 'workWriteLoopHappy',
  displayName: '工作写字循环(开心)',
  frames: [
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `WORK/WorkONE/Happy/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'WORK/WorkONE/Happy/B/_005_375.png', delay: 375 },
    { path: 'WORK/WorkONE/Happy/B/_006_250.png', delay: 250 },
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `WORK/WorkONE/Happy/B/_${String(i + 7).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: true,
};

/** 清洁循环 - 开心（仅B段循环） */
export const WORK_CLEAN_LOOP_HAPPY: AnimationConfig = {
  name: 'workCleanLoopHappy',
  displayName: '清洁循环(开心)',
  frames: [
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `WORK/WorkClean/Happy/B_1/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: true,
};

/** 跳绳循环 - 开心（仅B段循环） */
export const WORK_ROPE_SKIPPING_LOOP_HAPPY: AnimationConfig = {
  name: 'workRopeSkippingLoopHappy',
  displayName: '跳绳循环(开心)',
  frames: [
    ...Array.from({ length: 12 }, (_, i) => ({
      path: `WORK/RopeSkipping/Happy/B/1/B1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: true,
};

/** 移除对象循环 - 开心（仅B段循环） */
export const WORK_REMOVE_OBJECT_LOOP_HAPPY: AnimationConfig = {
  name: 'workRemoveObjectLoopHappy',
  displayName: '移除对象循环(开心)',
  frames: [
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `WORK/RemoveObject/Happy/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'WORK/RemoveObject/Happy/B/_005_250.png', delay: 250 },
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `WORK/RemoveObject/Happy/B/_${String(i + 6).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'WORK/RemoveObject/Happy/B/_009_250.png', delay: 250 },
  ],
  loop: true,
};

/** 玩耍循环 - 开心（仅B段循环） */
export const WORK_PLAY_LOOP_HAPPY: AnimationConfig = {
  name: 'workPlayLoopHappy',
  displayName: '玩耍循环(开心)',
  frames: [
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `WORK/PlayONE/Happy/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: true,
};

// 导出工作动画集合
export const WORK_ANIMATIONS: Record<string, AnimationConfig> = {
  // 完整A+B+C动画（8个）
  workCalligraphyHappy: WORK_CALLIGRAPHY_HAPPY,
  workStudyTwoHappy: WORK_STUDY_TWO_HAPPY,
  workWriteHappy: WORK_WRITE_HAPPY,
  workSpinPenHappy: WORK_SPIN_PEN_HAPPY,
  workCleanHappy: WORK_CLEAN_HAPPY,
  workRopeSkippingHappy: WORK_ROPE_SKIPPING_HAPPY,
  workRemoveObjectHappy: WORK_REMOVE_OBJECT_HAPPY,
  workPlayHappy: WORK_PLAY_HAPPY,
  
  // 独立循环动画（7个）
  workCalligraphyLoopHappy: WORK_CALLIGRAPHY_LOOP_HAPPY,
  workStudyTwoLoopHappy: WORK_STUDY_TWO_LOOP_HAPPY,
  workWriteLoopHappy: WORK_WRITE_LOOP_HAPPY,
  workCleanLoopHappy: WORK_CLEAN_LOOP_HAPPY,
  workRopeSkippingLoopHappy: WORK_ROPE_SKIPPING_LOOP_HAPPY,
  workRemoveObjectLoopHappy: WORK_REMOVE_OBJECT_LOOP_HAPPY,
  workPlayLoopHappy: WORK_PLAY_LOOP_HAPPY,
};
