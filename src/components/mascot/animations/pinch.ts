import type { AnimationConfig } from './idle';

// ========== 捏脸动画 - A+B+C 完整序列 ==========

/** 捏脸 - Happy */
export const PINCH_HAPPY: AnimationConfig = {
  name: 'pinchHappy',
  displayName: '捏脸(开心)',
  frames: [
    // A - 开始（1帧）
    { path: 'Pinch/Happy/A/_000_125.png', delay: 125 },
    // B - Loop（6帧，只取第一个B）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Pinch/Happy/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（21帧，第14帧delay=500）
    ...Array.from({ length: 21 }, (_, i) => {
      const delay = i === 13 ? 500 : 125;
      return {
        path: `Pinch/Happy/C/_${String(i).padStart(3, '0')}_${delay}.png`,
        delay
      };
    }),
  ],
  loop: false,
};

/** 捏脸 - Normal */
export const PINCH_NORMAL: AnimationConfig = {
  name: 'pinchNormal',
  displayName: '捏脸(普通)',
  frames: [
    // A - 开始（1帧）
    { path: 'Pinch/Nomal/A/_000_125.png', delay: 125 },
    // B - Loop（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Pinch/Nomal/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（21帧，第15和17帧delay=500）
    ...Array.from({ length: 21 }, (_, i) => {
      const delay = (i === 14 || i === 16) ? 500 : 125;
      return {
        path: `Pinch/Nomal/C/_${String(i).padStart(3, '0')}_${delay}.png`,
        delay
      };
    }),
  ],
  loop: false,
};

/** 捏脸 - 状态不佳 */
export const PINCH_POOR: AnimationConfig = {
  name: 'pinchPoor',
  displayName: '捏脸(状态不佳)',
  frames: [
    // A - 开始（1帧）
    { path: 'Pinch/PoorCondition/A/_000_125.png', delay: 125 },
    // B - Loop（6帧）
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `Pinch/PoorCondition/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（22帧）
    ...Array.from({ length: 22 }, (_, i) => ({
      path: `Pinch/PoorCondition/C/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// 导出捏脸动画集合
export const PINCH_ANIMATIONS: Record<string, AnimationConfig> = {
  pinchHappy: PINCH_HAPPY,
  pinchNormal: PINCH_NORMAL,
  pinchPoor: PINCH_POOR,
};

