import type { AnimationConfig } from './idle';

// ========== LevelUp动画 (LevelUP) ==========

/** LevelUp - Happy状态 */
export const LEVELUP_HAPPY: AnimationConfig = {
  name: 'levelupHappy',
  displayName: '升级(开心)',
  frames: Array.from({ length: 29 }, (_, i) => ({
    path: `LevelUP/Happy/HappyLevelUp_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** LevelUp - Normal状态 */
export const LEVELUP_NORMAL: AnimationConfig = {
  name: 'levelupNormal',
  displayName: '升级(普通)',
  frames: Array.from({ length: 26 }, (_, i) => {
    const delay = i === 20 ? 500 : 125;
    return {
      path: `LevelUP/Nomal/NormalLevelUp_${String(i).padStart(3, '0')}_${delay}.png`,
      delay
    };
  }),
  loop: false,
};

/** LevelUp - 状态不佳 */
export const LEVELUP_POOR: AnimationConfig = {
  name: 'levelupPoor',
  displayName: '升级(状态不佳)',
  frames: Array.from({ length: 27 }, (_, i) => {
    const delay = i === 21 ? 375 : 125;
    return {
      path: `LevelUP/PoorCondition/UnhappyLevelUp_${String(i).padStart(3, '0')}_${delay}.png`,
      delay
    };
  }),
  loop: false,
};

// 导出LevelUp动画集合
export const LEVELUP_ANIMATIONS: Record<string, AnimationConfig> = {
  levelupHappy: LEVELUP_HAPPY,
  levelupNormal: LEVELUP_NORMAL,
  levelupPoor: LEVELUP_POOR,
};
