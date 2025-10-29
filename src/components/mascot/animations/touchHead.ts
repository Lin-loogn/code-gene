import type { AnimationConfig } from './idle';

// ========== TouchHead动画 (Touch_Head) ==========

/** TouchHead - Happy（A:开始 + B:Loop + C:结束） */
export const TOUCH_HEAD_HAPPY: AnimationConfig = {
  name: 'touchHeadHappy',
  displayName: '摸头(开心)',
  frames: [
    // A - 开始（3帧）
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Touch_Head/Happy/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（12帧）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `Touch_Head/Happy/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Touch_Head/Happy/B/_005_250.png', delay: 250 },
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Touch_Head/Happy/B/_${String(i + 6).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（2帧）
    { path: 'Touch_Head/Happy/C/_000_250.png', delay: 250 },
    { path: 'Touch_Head/Happy/C/_001_125.png', delay: 125 },
  ],
  loop: false,
};

/** TouchHead - Normal（A:开始 + B:Loop + C:结束） */
export const TOUCH_HEAD_NORMAL: AnimationConfig = {
  name: 'touchHeadNormal',
  displayName: '摸头(普通)',
  frames: [
    // A - 开始（2帧）
    { path: 'Touch_Head/A_Nomal/TouchHead_0_250.png', delay: 250 },
    { path: 'Touch_Head/A_Nomal/TouchHead_1_125.png', delay: 125 },
    // B - Loop（11帧）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `Touch_Head/B_Nomal/TouchHead_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Touch_Head/B_Nomal/TouchHead_005_250.png', delay: 250 },
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `Touch_Head/B_Nomal/TouchHead_${String(i + 6).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（2帧）
    { path: 'Touch_Head/C_Nomal/TouchHead_0_125.png', delay: 125 },
    { path: 'Touch_Head/C_Nomal/TouchHead_1_250.png', delay: 250 },
  ],
  loop: false,
};

/** TouchHead - Ill（A:开始 + B:Loop + C:结束） */
export const TOUCH_HEAD_ILL: AnimationConfig = {
  name: 'touchHeadIll',
  displayName: '摸头(生病)',
  frames: [
    // A - 开始（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Touch_Head/A_ill/IllTouchHead_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（12帧）
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Touch_Head/B_ill/IllTouchHead_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Touch_Head/B_ill/IllTouchHead_003_625.png', delay: 625 },
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `Touch_Head/B_ill/IllTouchHead_${String(i + 4).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Touch_Head/B_ill/IllTouchHead_009_500.png', delay: 500 },
    { path: 'Touch_Head/B_ill/IllTouchHead_010_125.png', delay: 125 },
    { path: 'Touch_Head/B_ill/IllTouchHead_011_500.png', delay: 500 },
    // C - 结束（3帧）
    { path: 'Touch_Head/C_ill/IllTouchHead_000_250.png', delay: 250 },
    { path: 'Touch_Head/C_ill/IllTouchHead_001_125.png', delay: 125 },
    { path: 'Touch_Head/C_ill/IllTouchHead_002_125.png', delay: 125 },
  ],
  loop: false,
};

// 导出TouchHead动画集合
export const TOUCH_HEAD_ANIMATIONS: Record<string, AnimationConfig> = {
  touchHeadHappy: TOUCH_HEAD_HAPPY,
  touchHeadNormal: TOUCH_HEAD_NORMAL,
  touchHeadIll: TOUCH_HEAD_ILL,
};

