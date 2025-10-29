import type { AnimationConfig } from './idle';

// ========== 摸身体动画 (Touch_Body) - 仅Happy状态 ==========

/** 摸身体 - Happy1（A:开始 + B:Loop + C:结束） */
export const TOUCH_BODY_HAPPY_1: AnimationConfig = {
  name: 'touchBodyHappy1',
  displayName: '摸身体(开心1)',
  frames: [
    // A - 开始（15帧）
    ...Array.from({ length: 15 }, (_, i) => {
      const delays = [125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 375, 125, 125, 125, 125];
      return {
        path: `Touch_Body/A_Happy/tb1/TouchHappyA_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // B - Loop（14帧）
    ...Array.from({ length: 14 }, (_, i) => {
      const delay = i === 13 ? 500 : 125;
      return {
        path: `Touch_Body/B_Happy/tb1/HappyLoop_${String(i).padStart(3, '0')}_${delay}.png`,
        delay
      };
    }),
    // C - 结束（3帧）
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Touch_Body/C_Happy/tb1/TouchHappyC_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 摸身体 - Happy2害羞版（A:开始 + B:Loop + C:结束） */
export const TOUCH_BODY_HAPPY_2: AnimationConfig = {
  name: 'touchBodyHappy2',
  displayName: '摸身体(开心2-害羞)',
  frames: [
    // A - 开始（8帧）
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `Touch_Body/A_Happy/tb2/ShyTouchedBody2_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（11帧）
    ...Array.from({ length: 11 }, (_, i) => ({
      path: `Touch_Body/B_Happy/tb2/ShyTouchedBody2_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（3帧）
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Touch_Body/C_Happy/tb2/ShyTouchedBody_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 摸身体 - Happy转身（A:开始 + B:Loop + C:结束） */
export const TOUCH_BODY_HAPPY_TURN: AnimationConfig = {
  name: 'touchBodyHappyTurn',
  displayName: '摸身体(开心转身)',
  frames: [
    // A - 开始（3帧，只取第一个A变体）
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Touch_Body/Happy_Turn/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（15帧，只取第一个B变体）
    ...Array.from({ length: 15 }, (_, i) => ({
      path: `Touch_Body/Happy_Turn/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（4帧，只取第一个C变体）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Touch_Body/Happy_Turn/C/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// 导出摸身体动画集合
export const TOUCH_BODY_ANIMATIONS: Record<string, AnimationConfig> = {
  touchBodyHappy1: TOUCH_BODY_HAPPY_1,
  touchBodyHappy2: TOUCH_BODY_HAPPY_2,
  touchBodyHappyTurn: TOUCH_BODY_HAPPY_TURN,
};

