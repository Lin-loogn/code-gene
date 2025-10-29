import type { AnimationConfig } from './idle';

// ========== 开心状态待机 (Happy) ==========

/** 默认待机 - 开心循环A */
export const DEFAULT_HAPPY_1: AnimationConfig = {
  name: 'defaultHappy1',
  displayName: '默认待机(开心循环A)',
  frames: [
    ...Array.from({ length: 13 }, (_, i) => {
      const delays = [125, 125, 125, 125, 125, 250, 125, 125, 125, 125, 125, 125, 250];
      return {
        path: `Default/Happy/1/循环A_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
  ],
  loop: true,
};

/** 默认待机 - 开心循环B */
export const DEFAULT_HAPPY_2: AnimationConfig = {
  name: 'defaultHappy2',
  displayName: '默认待机(开心循环B)',
  frames: [
    ...Array.from({ length: 13 }, (_, i) => {
      const delays = [125, 125, 125, 125, 125, 250, 125, 125, 125, 125, 125, 125, 250];
      return {
        path: `Default/Happy/2/循环B_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
  ],
  loop: true,
};

/** 默认待机 - 开心循环C */
export const DEFAULT_HAPPY_3: AnimationConfig = {
  name: 'defaultHappy3',
  displayName: '默认待机(开心循环C)',
  frames: [
    ...Array.from({ length: 13 }, (_, i) => {
      const delays = [125, 125, 125, 125, 125, 250, 125, 125, 125, 125, 125, 125, 250];
      return {
        path: `Default/Happy/3/循环_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
  ],
  loop: true,
};

// ========== 普通状态待机 (Normal) ==========

/** 默认待机 - 普通1 */
export const DEFAULT_NORMAL_1: AnimationConfig = {
  name: 'defaultNormal1',
  displayName: '默认待机(普通1)',
  frames: [
    ...Array.from({ length: 8 }, (_, i) => {
      const delays = [250, 125, 125, 375, 125, 250, 125, 125];
      return {
        path: `Default/Nomal/1/_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
  ],
  loop: true,
};

/** 默认待机 - 普通2 */
export const DEFAULT_NORMAL_2: AnimationConfig = {
  name: 'defaultNormal2',
  displayName: '默认待机(普通2)',
  frames: [
    ...Array.from({ length: 8 }, (_, i) => {
      const delays = [250, 125, 125, 375, 125, 250, 125, 125];
      return {
        path: `Default/Nomal/2/_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
  ],
  loop: true,
};

/** 默认待机 - 普通3 */
export const DEFAULT_NORMAL_3: AnimationConfig = {
  name: 'defaultNormal3',
  displayName: '默认待机(普通3)',
  frames: [
    ...Array.from({ length: 8 }, (_, i) => {
      const delays = [250, 125, 125, 375, 125, 250, 125, 125];
      return {
        path: `Default/Nomal/3/_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
  ],
  loop: true,
};

// ========== 生病状态待机 (Ill) ==========

/** 默认待机 - 生病循环 */
export const DEFAULT_ILL_1: AnimationConfig = {
  name: 'defaultIll1',
  displayName: '默认待机(生病循环)',
  frames: [
    ...Array.from({ length: 13 }, (_, i) => {
      const delays = [125, 125, 125, 500, 125, 125, 500, 125, 125, 500, 125, 125, 375];
      return {
        path: `Default/Ill/1/生病循环1_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
  ],
  loop: true,
};

/** 默认待机 - 生病咳嗽 */
export const DEFAULT_ILL_2: AnimationConfig = {
  name: 'defaultIll2',
  displayName: '默认待机(生病咳嗽)',
  frames: [
    ...Array.from({ length: 20 }, (_, i) => {
      const delays = [125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 500, 125, 125, 250, 125, 125, 125];
      return {
        path: `Default/Ill/2/生病咳嗽_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
  ],
  loop: true,
};

// ========== 状态不佳待机 (PoorCondition) ==========

/** 默认待机 - 状态不佳1 */
export const DEFAULT_POOR_1: AnimationConfig = {
  name: 'defaultPoor1',
  displayName: '默认待机(状态不佳1)',
  frames: [
    ...Array.from({ length: 17 }, (_, i) => {
      const delays = [125, 125, 125, 125, 375, 125, 125, 125, 500, 125, 125, 125, 375, 375, 125, 125, 125];
      return {
        path: `Default/PoorCondition/1/_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
  ],
  loop: true,
};

/** 默认待机 - 状态不佳2 */
export const DEFAULT_POOR_2: AnimationConfig = {
  name: 'defaultPoor2',
  displayName: '默认待机(状态不佳2)',
  frames: [
    ...Array.from({ length: 17 }, (_, i) => {
      const delays = [125, 125, 125, 125, 375, 125, 125, 125, 500, 125, 125, 125, 375, 375, 125, 125, 125];
      return {
        path: `Default/PoorCondition/2/_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
  ],
  loop: true,
};

// 导出默认待机动画集合
export const DEFAULT_ANIMATIONS: Record<string, AnimationConfig> = {
  // 开心状态（3个变体）
  defaultHappy1: DEFAULT_HAPPY_1,
  defaultHappy2: DEFAULT_HAPPY_2,
  defaultHappy3: DEFAULT_HAPPY_3,
  
  // 普通状态（3个变体）
  defaultNormal1: DEFAULT_NORMAL_1,
  defaultNormal2: DEFAULT_NORMAL_2,
  defaultNormal3: DEFAULT_NORMAL_3,
  
  // 生病状态（2个变体）
  defaultIll1: DEFAULT_ILL_1,
  defaultIll2: DEFAULT_ILL_2,
  
  // 状态不佳（2个变体）
  defaultPoor1: DEFAULT_POOR_1,
  defaultPoor2: DEFAULT_POOR_2,
};

// 导出默认动画键列表（用于随机选择）
export const DEFAULT_ANIMATION_KEYS = Object.keys(DEFAULT_ANIMATIONS);

