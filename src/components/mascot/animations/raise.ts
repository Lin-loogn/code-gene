import type { AnimationConfig } from './idle';

// ========== 提起静止动画 - A+B+C 完整序列 ==========

/** 提起静止 - Happy（HeroLanding版本） */
export const RAISE_STATIC_HAPPY: AnimationConfig = {
  name: 'raiseStaticHappy',
  displayName: '提起静止(开心-英雄落地)',
  frames: [
    // A - 开始（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Raise/Raised_Static/A_Happy/HappyLiftStillLeft_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（6帧）
    ...Array.from({ length: 6 }, (_, i) => {
      const delays = [375, 125, 125, 500, 125, 250];
      return {
        path: `Raise/Raised_Static/B_Happy/HappyLiftStillLeft_${String(i + 6).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C - 结束（HeroLanding，21帧，第7帧delay=500）
    ...Array.from({ length: 21 }, (_, i) => {
      const delay = i === 6 ? 500 : 125;
      return {
        path: `Raise/Raised_Static/C_Happy_2/HeroLandingC_${String(i).padStart(3, '0')}_${delay}.png`,
        delay
      };
    }),
  ],
  loop: false,
};

// ========== 提起DogPaddle动画 - 独立Loop动画 ==========

/** 提起DogPaddle - Happy */
export const RAISE_DYNAMIC_HAPPY: AnimationConfig = {
  name: 'raiseDynamicHappy',
  displayName: '提起狗刨(开心)',
  frames: Array.from({ length: 22 }, (_, i) => {
    // 前11帧是Right，后11帧是Left
    const prefix = i < 11 ? 'HLiftDogPaddleRight' : 'HLiftDogPaddleLeft';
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

