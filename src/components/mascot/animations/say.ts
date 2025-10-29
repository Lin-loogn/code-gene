import type { AnimationConfig } from './idle';

// ========== PointSelfTalk (Self) - A+B+C ==========

/** PointSelfTalk（A + B_1 + C，只取第一个B） */
export const SAY_SELF: AnimationConfig = {
  name: 'saySelf',
  displayName: '指着自己说话',
  frames: [
    // A - 开始（6帧）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `Say/Self/A/PointSelfTalk_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Say/Self/A/PointSelfTalk_005_500.png', delay: 500 },
    // B - Loop（15帧，只取 B_1）
    ...Array.from({ length: 15 }, (_, i) => ({
      path: `Say/Self/B_1/Timeline_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Say/Self/C/${i + 1}.png_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 严肃说话 (Serious) - A+B+C ==========

/** 严肃说话（A + B + C） */
export const SAY_SERIOUS: AnimationConfig = {
  name: 'saySerious',
  displayName: '严肃说话',
  frames: [
    // A - 开始（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Say/Serious/A/CrossArmsBefore_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Say/Serious/B/TalkingMouth_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Say/Serious/C/UnCrossArms_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 闪亮说话 (Shining) - A+B+C ==========

/** 闪亮说话（A + B_1 + C，只取第一个B） */
export const SAY_SHINING: AnimationConfig = {
  name: 'sayShining',
  displayName: '闪亮说话',
  frames: [
    // A - 开始（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `Say/Shining/A/talkstar_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（6帧，只取 B_1）
    ...Array.from({ length: 6 }, (_, i) => {
      const delay = i === 5 ? 250 : 125;
      return {
        path: `Say/Shining/B_1/talkwink_${String(i).padStart(3, '0')}_${delay}.png`,
        delay
      };
    }),
    // C - 结束（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Say/Shining/C/talkstar_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 害羞说话 (Shy) - A+B+C ==========

/** 害羞说话（A + B + C，只取第一个B） */
export const SAY_SHY: AnimationConfig = {
  name: 'sayShy',
  displayName: '害羞说话',
  frames: [
    // A - 开始（5帧）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `Say/Shy/A/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B - Loop（5帧，只取第一个 B）
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `Say/Shy/B/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C - 结束（7帧）
    ...Array.from({ length: 7 }, (_, i) => ({
      path: `Say/Shy/C/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// 导出说话动画集合
export const SAY_ANIMATIONS: Record<string, AnimationConfig> = {
  saySelf: SAY_SELF,
  saySerious: SAY_SERIOUS,
  sayShining: SAY_SHINING,
  sayShy: SAY_SHY,
};
