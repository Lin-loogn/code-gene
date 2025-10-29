import type { AnimationConfig } from './idle';

// ========== 跳舞动画 - A+B+C 完整序列 ==========

/** 跳舞 - Happy1（A + B_Happy_1 + C_Happy_1） */
export const MUSIC_DANCE_HAPPY_1: AnimationConfig = {
  name: 'musicDanceHappy1',
  displayName: '跳舞(开心1)',
  frames: [
    // A - 开始（1帧）
    { path: 'Music/A/Happy/Happy_000_125.png', delay: 125 },
    // B - Loop（22帧，取 Happy_1）
    ...Array.from({ length: 22 }, (_, i) => ({
      path: `Music/B/Happy_1/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（3帧，Happy_1）
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Music/C/Happy_1/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 跳舞 - Happy2（A + B_Happy_2 + C_Happy_2） */
export const MUSIC_DANCE_HAPPY_2: AnimationConfig = {
  name: 'musicDanceHappy2',
  displayName: '跳舞(开心2)',
  frames: [
    // A - 开始（1帧）
    { path: 'Music/A/Happy/Happy_000_125.png', delay: 125 },
    // B - Loop（16帧，取 Happy_2）
    ...Array.from({ length: 16 }, (_, i) => ({
      path: `Music/B/Happy_2/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（6帧，Happy_2）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Music/C/Happy_2/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 跳舞 - Normal1（A + B_Nomal_1 + C_Nomal_1） */
export const MUSIC_DANCE_NORMAL_1: AnimationConfig = {
  name: 'musicDanceNormal1',
  displayName: '跳舞(普通1)',
  frames: [
    // A - 开始（1帧）
    { path: 'Music/A/Nomal/Nomal_000_125.png', delay: 125 },
    // B - Loop（22帧，取 Nomal_1）
    ...Array.from({ length: 22 }, (_, i) => ({
      path: `Music/B/Nomal_1/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（6帧，Nomal_1）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Music/C/Nomal_1/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 跳舞 - Normal2（A + B_Nomal_2 + C_Nomal_2） */
export const MUSIC_DANCE_NORMAL_2: AnimationConfig = {
  name: 'musicDanceNormal2',
  displayName: '跳舞(普通2)',
  frames: [
    // A - 开始（1帧）
    { path: 'Music/A/Nomal/Nomal_000_125.png', delay: 125 },
    // B - Loop（16帧，取 Nomal_2）
    ...Array.from({ length: 16 }, (_, i) => ({
      path: `Music/B/Nomal_2/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（3帧，Nomal_2）
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Music/C/Nomal_2/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 跳舞 - 状态不佳（A + B_PoorCondition/3 + C_PoorCondition） */
export const MUSIC_DANCE_POOR: AnimationConfig = {
  name: 'musicDancePoor',
  displayName: '跳舞(状态不佳)',
  frames: [
    // A - 开始（1帧）
    { path: 'Music/A/PoorCondition/PoorCondition_000_125.png', delay: 125 },
    // B - Loop（22帧，取 PoorCondition/3，只取第一个B）
    ...Array.from({ length: 22 }, (_, i) => ({
      path: `Music/B/PoorCondition/3/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（3帧）
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Music/C/PoorCondition/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 唱歌动画 - Single 独立完整动画 ==========

/** 唱歌 - Happy */
export const MUSIC_SING_HAPPY: AnimationConfig = {
  name: 'musicSingHappy',
  displayName: '唱歌(开心)',
  frames: Array.from({ length: 14 }, (_, i) => ({
    path: `Music/Single/Happy/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 唱歌 - Normal */
export const MUSIC_SING_NORMAL: AnimationConfig = {
  name: 'musicSingNormal',
  displayName: '唱歌(普通)',
  frames: Array.from({ length: 14 }, (_, i) => ({
    path: `Music/Single/Nomal/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

/** 唱歌 - 状态不佳 */
export const MUSIC_SING_POOR: AnimationConfig = {
  name: 'musicSingPoor',
  displayName: '唱歌(状态不佳)',
  frames: Array.from({ length: 14 }, (_, i) => ({
    path: `Music/Single/PoorCondition/_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: true,
};

// 导出音乐动画集合
export const MUSIC_ANIMATIONS: Record<string, AnimationConfig> = {
  // 跳舞动画（A+B+C，5个）
  musicDanceHappy1: MUSIC_DANCE_HAPPY_1,
  musicDanceHappy2: MUSIC_DANCE_HAPPY_2,
  musicDanceNormal1: MUSIC_DANCE_NORMAL_1,
  musicDanceNormal2: MUSIC_DANCE_NORMAL_2,
  musicDancePoor: MUSIC_DANCE_POOR,
  
  // 唱歌动画（独立，3个）
  musicSingHappy: MUSIC_SING_HAPPY,
  musicSingNormal: MUSIC_SING_NORMAL,
  musicSingPoor: MUSIC_SING_POOR,
};
