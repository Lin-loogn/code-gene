import type { AnimationConfig } from './idle';

// ========== 升级动画 (LevelUP) ==========

/** 升级 - 开心状态 */
export const LEVELUP_HAPPY: AnimationConfig = {
  name: 'levelupHappy',
  displayName: '升级(开心)',
  frames: Array.from({ length: 29 }, (_, i) => ({
    path: `LevelUP/Happy/开心升级_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 升级 - 普通状态 */
export const LEVELUP_NORMAL: AnimationConfig = {
  name: 'levelupNormal',
  displayName: '升级(普通)',
  frames: Array.from({ length: 26 }, (_, i) => {
    const delay = i === 20 ? 500 : 125;
    return {
      path: `LevelUP/Nomal/普通升级_${String(i).padStart(3, '0')}_${delay}.png`,
      delay
    };
  }),
  loop: false,
};

/** 升级 - 状态不佳 */
export const LEVELUP_POOR: AnimationConfig = {
  name: 'levelupPoor',
  displayName: '升级(状态不佳)',
  frames: Array.from({ length: 27 }, (_, i) => {
    const delay = i === 21 ? 375 : 125;
    return {
      path: `LevelUP/PoorCondition/不开心升级_${String(i).padStart(3, '0')}_${delay}.png`,
      delay
    };
  }),
  loop: false,
};

// 导出升级动画集合
export const LEVELUP_ANIMATIONS: Record<string, AnimationConfig> = {
  levelupHappy: LEVELUP_HAPPY,
  levelupNormal: LEVELUP_NORMAL,
  levelupPoor: LEVELUP_POOR,
};
