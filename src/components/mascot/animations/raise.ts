import type { AnimationConfig } from './idle';

// ========== 提起静止动画 - A+B+C 完整序列 ==========

/** 提起静止 - 开心（英雄落地版本） */
export const RAISE_STATIC_HAPPY: AnimationConfig = {
  name: 'raiseStaticHappy',
  displayName: '提起静止(开心-英雄落地)',
  frames: [
    // A - 开始（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Raise/Raised_Static/A_Happy/哈皮提起静止向左_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - 循环（6帧）
    ...Array.from({ length: 6 }, (_, i) => {
      const delays = [375, 125, 125, 500, 125, 250];
      return {
        path: `Raise/Raised_Static/B_Happy/哈皮提起静止向左_${String(i + 6).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C - 结束（英雄落地，21帧，第7帧delay=500）
    ...Array.from({ length: 21 }, (_, i) => {
      const delay = i === 6 ? 500 : 125;
      return {
        path: `Raise/Raised_Static/C_Happy_2/英雄落地C_${String(i).padStart(3, '0')}_${delay}.png`,
        delay
      };
    }),
  ],
  loop: false,
};

// ========== 提起狗刨动画 - 独立循环动画 ==========

/** 提起狗刨 - 开心 */
export const RAISE_DYNAMIC_HAPPY: AnimationConfig = {
  name: 'raiseDynamicHappy',
  displayName: '提起狗刨(开心)',
  frames: Array.from({ length: 22 }, (_, i) => {
    // 前11帧是向右，后11帧是向左
    const prefix = i < 11 ? 'H提起狗刨向右' : 'H提起狗刨向左';
    return {
      path: `Raise/Raised_Dynamic/Happy/${prefix}_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    };
  }),
  loop: true,
};

// 导出提起动画集合
export const RAISE_ANIMATIONS: Record<string, AnimationConfig> = {
  raiseStaticHappy: RAISE_STATIC_HAPPY,
  raiseDynamicHappy: RAISE_DYNAMIC_HAPPY,
};

