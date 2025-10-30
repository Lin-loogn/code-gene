import type { AnimationConfig } from './idle';

// ========== Happy状态收礼物 (Happy) ==========

/** 收礼物 - Happy - 从后面 */
export const GIFT_HAPPY_BACK: AnimationConfig = {
  name: 'giftHappyBack',
  displayName: '收礼物(开心-从后面)',
  frames: [
    // 前20帧 delay=125
    ...Array.from({ length: 20 }, (_, i) => ({
      path: `Gift/Happy/back/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // 第21帧 delay=250
    { path: 'Gift/Happy/back/_020_250.png', delay: 250 },
    // 后23帧 delay=125
    ...Array.from({ length: 23 }, (_, i) => ({
      path: `Gift/Happy/back/_${String(i + 21).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 收礼物 - Happy - 从前面 */
export const GIFT_HAPPY_FRONT: AnimationConfig = {
  name: 'giftHappyFront',
  displayName: '收礼物(开心-从前面)',
  frames: [
    { path: 'Gift/Happy/front/_000_500.png', delay: 500 },
    ...Array.from({ length: 13 }, (_, i) => ({
      path: `Gift/Happy/front/_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Gift/Happy/front/_014_625.png', delay: 625 },
    { path: 'Gift/Happy/front/_015_2875.png', delay: 2875 },
  ],
  loop: false,
};

// ========== Normal状态收礼物 (Normal) ==========

/** 收礼物 - Normal - 从后面 */
export const GIFT_NORMAL_BACK: AnimationConfig = {
  name: 'giftNormalBack',
  displayName: '收礼物(普通-从后面)',
  frames: [
    // 前8帧
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `Gift/Nomal/back_lay/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Gift/Nomal/back_lay/_008_500.png', delay: 500 },
    // 中间8帧
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `Gift/Nomal/back_lay/_${String(i + 9).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Gift/Nomal/back_lay/_017_250.png', delay: 250 },
    // 后9帧（文件名前缀为 2_）
    ...Array.from({ length: 9 }, (_, i) => ({
      path: `Gift/Nomal/back_lay/2_${String(i + 18).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 收礼物 - Normal - 从前面 */
export const GIFT_NORMAL_FRONT: AnimationConfig = {
  name: 'giftNormalFront',
  displayName: '收礼物(普通-从前面)',
  frames: [
    { path: 'Gift/Nomal/front_lay/_000_500.png', delay: 500 },
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Gift/Nomal/front_lay/_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Gift/Nomal/front_lay/_005_750.png', delay: 750 },
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `Gift/Nomal/front_lay/_${String(i + 6).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Gift/Nomal/front_lay/_009_625.png', delay: 625 },
    { path: 'Gift/Nomal/front_lay/2_010_1125.png', delay: 1125 },
  ],
  loop: false,
};

// ========== Ill状态收礼物 (Ill) ==========

/** 收礼物 - Ill - 从后面 */
export const GIFT_ILL_BACK: AnimationConfig = {
  name: 'giftIllBack',
  displayName: '收礼物(生病-从后面)',
  frames: Array.from({ length: 22 }, (_, i) => ({
    path: `Gift/Ill/back_lay/illback_${String(i).padStart(3, '0')}_125.png`,
    delay: 125
  })),
  loop: false,
};

/** 收礼物 - Ill - 从前面 */
export const GIFT_ILL_FRONT: AnimationConfig = {
  name: 'giftIllFront',
  displayName: '收礼物(生病-从前面)',
  frames: [
    { path: 'Gift/Ill/front_lay/ReceiveGiftHand_000_1375.png', delay: 1375 },
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `Gift/Ill/front_lay/ReceiveGiftHand_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Gift/Ill/front_lay/ReceiveGiftHand_005_875.png', delay: 875 },
  ],
  loop: false,
};

// ========== 状态不佳收礼物 (PoorCondition) ==========

/** 收礼物 - 状态不佳 - 从后面 */
export const GIFT_POOR_BACK: AnimationConfig = {
  name: 'giftPoorBack',
  displayName: '收礼物(状态不佳-从后面)',
  frames: [
    { path: 'Gift/PoorCondition/back_lay/1_000_125.png', delay: 125 },
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `Gift/PoorCondition/back_lay/back_lay_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Gift/PoorCondition/back_lay/back_lay_009_500.png', delay: 500 },
    ...Array.from({ length: 13 }, (_, i) => ({
      path: `Gift/PoorCondition/back_lay/back_lay_${String(i + 10).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 收礼物 - 状态不佳 - 从前面 */
export const GIFT_POOR_FRONT: AnimationConfig = {
  name: 'giftPoorFront',
  displayName: '收礼物(状态不佳-从前面)',
  frames: [
    { path: 'Gift/PoorCondition/front_lay/_000_500.png', delay: 500 },
    ...Array.from({ length: 5 }, (_, i) => ({
      path: `Gift/PoorCondition/front_lay/_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    { path: 'Gift/PoorCondition/front_lay/_006_500.png', delay: 500 },
    { path: 'Gift/PoorCondition/front_lay/_007_1625.png', delay: 1625 },
  ],
  loop: false,
};

// 导出礼物动画集合
export const GIFT_ANIMATIONS: Record<string, AnimationConfig> = {
  // Happy状态
  giftHappyBack: GIFT_HAPPY_BACK,
  giftHappyFront: GIFT_HAPPY_FRONT,
  
  // Normal状态
  giftNormalBack: GIFT_NORMAL_BACK,
  giftNormalFront: GIFT_NORMAL_FRONT,
  
  // Ill状态
  giftIllBack: GIFT_ILL_BACK,
  giftIllFront: GIFT_ILL_FRONT,
  
  // 状态不佳
  giftPoorBack: GIFT_POOR_BACK,
  giftPoorFront: GIFT_POOR_FRONT,
};
