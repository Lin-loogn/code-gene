import type { AnimationConfig } from './idle';

// ========== 爬墙动画 (Climb) ==========

/** 从左边爬墙 - 开心 */
export const CLIMB_LEFT_HAPPY: AnimationConfig = {
  name: 'climbLeftHappy',
  displayName: '从左边爬墙(开心)',
  frames: [
    // A
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/climb.left/A_Happy/A_Happy_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `MOVE/climb.left/B_Happy/哈皮从左边爬_${String(i).padStart(3, '0')}_250.png`,
      delay: 250
    })),
    // C
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/climb.left/C_Happy/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 从左边爬墙 - 普通 */
export const CLIMB_LEFT_NORMAL: AnimationConfig = {
  name: 'climbLeftNormal',
  displayName: '从左边爬墙(普通)',
  frames: [
    // A
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/climb.left/A_Nomal/向左爬上_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `MOVE/climb.left/B_Nomal/从左边爬_${String(i).padStart(3, '0')}_250.png`,
      delay: 250
    })),
    // C
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/climb.left/C_Nomal/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 从左边爬墙 - 状态不佳（只取第一组：A_1 + B_1 + C_1） */
export const CLIMB_LEFT_POOR: AnimationConfig = {
  name: 'climbLeftPoor',
  displayName: '从左边爬墙(状态不佳)',
  frames: [
    // A_1
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/climb.left/PoorCondition/A_1/B1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B_1 (只取第一个 B)
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `MOVE/climb.left/PoorCondition/B_1/_${String(i).padStart(3, '0')}_250.png`,
      delay: 250
    })),
    // C_1
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/climb.left/PoorCondition/C_1/C1_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 从右边爬墙 - 开心 */
export const CLIMB_RIGHT_HAPPY: AnimationConfig = {
  name: 'climbRightHappy',
  displayName: '从右边爬墙(开心)',
  frames: [
    // A
    { path: 'MOVE/climb.right/A_Happy/从右边爬上000_125.png', delay: 125 },
    { path: 'MOVE/climb.right/A_Happy/从右边爬上001_125.png', delay: 125 },
    { path: 'MOVE/climb.right/A_Happy/从右边爬上002_125.png', delay: 125 },
    // B
    { path: 'MOVE/climb.right/B_Happy/从右边爬上0002.png_000_250.png', delay: 250 },
    { path: 'MOVE/climb.right/B_Happy/从右边爬上0004.png_001_250.png', delay: 250 },
    { path: 'MOVE/climb.right/B_Happy/从右边爬上0006.png_002_250.png', delay: 250 },
    { path: 'MOVE/climb.right/B_Happy/从右边爬上0008.png_003_250.png', delay: 250 },
    // C
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/climb.right/C_Happy/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 从右边爬墙 - 普通 */
export const CLIMB_RIGHT_NORMAL: AnimationConfig = {
  name: 'climbRightNormal',
  displayName: '从右边爬墙(普通)',
  frames: [
    // A
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/climb.right/A_Nomal/从右爬上_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `MOVE/climb.right/B_Nomal/从右边爬_${String(i).padStart(3, '0')}_250.png`,
      delay: 250
    })),
    // C
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/climb.right/C_Nomal/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 从顶部向左爬 - 开心 */
export const CLIMB_TOP_LEFT_HAPPY: AnimationConfig = {
  name: 'climbTopLeftHappy',
  displayName: '从顶部向左爬(开心)',
  frames: [
    // A
    { path: 'MOVE/climb.top.left/A_Happy/Happy_000_125.png', delay: 125 },
    // B
    ...Array.from({ length: 4 }, (_, i) => {
      const delays = [375, 125, 125, 375];
      return {
        path: `MOVE/climb.top.left/B/Happy/在上向左_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `MOVE/climb.top.left/C_Happy/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 从顶部向左爬 - 普通 */
export const CLIMB_TOP_LEFT_NORMAL: AnimationConfig = {
  name: 'climbTopLeftNormal',
  displayName: '从顶部向左爬(普通)',
  frames: [
    // A
    { path: 'MOVE/climb.top.left/A_Nomal/_000_125.png', delay: 125 },
    // B
    ...Array.from({ length: 4 }, (_, i) => {
      const delays = [375, 125, 125, 375];
      return {
        path: `MOVE/climb.top.left/B/Nomal/从上向左爬_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C
    { path: 'MOVE/climb.top.left/C_Nomal/Nomal_000_125.png', delay: 125 },
    { path: 'MOVE/climb.top.left/C_Nomal/Nomal_001_125.png', delay: 125 },
  ],
  loop: false,
};

/** 从顶部向左爬 - 状态不佳 */
export const CLIMB_TOP_LEFT_POOR: AnimationConfig = {
  name: 'climbTopLeftPoor',
  displayName: '从顶部向左爬(状态不佳)',
  frames: [
    // A
    { path: 'MOVE/climb.top.left/A_PoorCondition/PoorCondition_000_125.png', delay: 125 },
    // B
    ...Array.from({ length: 4 }, (_, i) => {
      const delays = [375, 125, 125, 375];
      return {
        path: `MOVE/climb.top.left/B/PoorCondition/_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `MOVE/climb.top.left/C_PoorCondition/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 爬行动画 (Crawl) ==========

/** 向左爬行 - 开心 */
export const CRAWL_LEFT_HAPPY: AnimationConfig = {
  name: 'crawlLeftHappy',
  displayName: '向左爬行(开心)',
  frames: [
    // A
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/crawl.left/A_Happy/哈皮爬起向左_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B
    ...Array.from({ length: 10 }, (_, i) => {
      const delays = [250, 125, 125, 250, 125, 125, 250, 125, 125, 250];
      return {
        path: `MOVE/crawl.left/B_Happy/哈皮向左爬行_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C (文件名从004开始)
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `MOVE/crawl.left/C_Happy/哈皮爬起向左_${String(i + 4).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 向左爬行 - 普通 */
export const CRAWL_LEFT_NORMAL: AnimationConfig = {
  name: 'crawlLeftNormal',
  displayName: '向左爬行(普通)',
  frames: [
    // A
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/crawl.left/A_Nomal/爬行趴地向左_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B
    ...Array.from({ length: 9 }, (_, i) => {
      const delays = [250, 125, 125, 250, 250, 250, 125, 125, 250];
      return {
        path: `MOVE/crawl.left/B_Nomal/爬行向左_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `MOVE/crawl.left/C_Nomal/爬行爬起向左_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 向左爬行 - 状态不佳 */
export const CRAWL_LEFT_POOR: AnimationConfig = {
  name: 'crawlLeftPoor',
  displayName: '向左爬行(状态不佳)',
  frames: [
    // A
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/crawl.left/A_PoorCondition/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B
    ...Array.from({ length: 9 }, (_, i) => {
      const delays = [250, 125, 125, 250, 250, 250, 125, 125, 250];
      return {
        path: `MOVE/crawl.left/B_PoorCondition/_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `MOVE/crawl.left/C_PoorCondition/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 行走动画 (Walk) ==========

/** 向左走 - 普通 */
export const WALK_LEFT_NORMAL: AnimationConfig = {
  name: 'walkLeftNormal',
  displayName: '向左走(普通)',
  frames: [
    // A
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/walk.left/A_Nomal/走路向左_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `MOVE/walk.left/B_Nomal/走路向左_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `MOVE/walk.left/C_Nomal/走路向左_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 向右走 - 普通 */
export const WALK_RIGHT_NORMAL: AnimationConfig = {
  name: 'walkRightNormal',
  displayName: '向右走(普通)',
  frames: [
    // A
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/walk.right/A_Nomal/走路向右_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `MOVE/walk.right/B_Nomal/走路向右_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C
    ...Array.from({ length: 6 }, (_, i) => ({
      path: `MOVE/walk.right/C_Nomal/走路向右_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 快速向左走 - 开心 */
export const WALK_LEFT_FASTER: AnimationConfig = {
  name: 'walkLeftFaster',
  displayName: '快速向左走(开心)',
  frames: [
    // A
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `MOVE/walk.left.faster/A_Happy/哈皮走路向左_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B
    ...Array.from({ length: 10 }, (_, i) => ({
      path: `MOVE/walk.left.faster/B_Happy/哈皮左走_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C
    ...Array.from({ length: 2 }, (_, i) => ({
      path: `MOVE/walk.left.faster/C_Happy/哈皮走路向左_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 快速向右走 - 开心 */
export const WALK_RIGHT_FASTER: AnimationConfig = {
  name: 'walkRightFaster',
  displayName: '快速向右走(开心)',
  frames: [
    // A (文件名特殊)
    { path: 'MOVE/walk.right.faster/A_Happy/走路向右.png_000_125.png', delay: 125 },
    { path: 'MOVE/walk.right.faster/A_Happy/走路向右2.png_001_250.png', delay: 250 },
    // B
    ...Array.from({ length: 10 }, (_, i) => ({
      path: `MOVE/walk.right.faster/B_Happy/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C (文件名显示"向左"但在"向右"文件夹中)
    { path: 'MOVE/walk.right.faster/C_Happy/哈皮走路向左_000_125.png', delay: 125 },
    { path: 'MOVE/walk.right.faster/C_Happy/哈皮走路向左_001_125.png', delay: 125 },
  ],
  loop: false,
};

/** 慢速向左走 - 状态不佳（只取第一个B变体：B_PoorCondition_1） */
export const WALK_LEFT_SLOW: AnimationConfig = {
  name: 'walkLeftSlow',
  displayName: '慢速向左走(状态不佳)',
  frames: [
    // A (PoorCondition_A)
    { path: 'MOVE/walk.left.slow/PoorCondition_A/SE_000_125.png', delay: 125 },
    { path: 'MOVE/walk.left.slow/PoorCondition_A/SE_001_125.png', delay: 125 },
    { path: 'MOVE/walk.left.slow/PoorCondition_A/SE_002_125.png', delay: 125 },
    // B (只取 B_PoorCondition_1)
    ...Array.from({ length: 5 }, (_, i) => {
      const delays = [125, 125, 125, 125, 500];
      return {
        path: `MOVE/walk.left.slow/B_PoorCondition_1/左走1_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C (PoorCondition_C)
    { path: 'MOVE/walk.left.slow/PoorCondition_C/PoorCondition_C_000_125.png', delay: 125 },
    { path: 'MOVE/walk.left.slow/PoorCondition_C/PoorCondition_C_001_125.png', delay: 125 },
    { path: 'MOVE/walk.left.slow/PoorCondition_C/PoorCondition_C_002_125.png', delay: 125 },
  ],
  loop: false,
};

/** 慢速向右走 - 状态不佳（只取第一个B变体：B_PoorCondition_1） */
export const WALK_RIGHT_SLOW: AnimationConfig = {
  name: 'walkRightSlow',
  displayName: '慢速向右走(状态不佳)',
  frames: [
    // A
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/walk.right.slow/PoorCondition_A/SE_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B (只取 B_PoorCondition_1，文件名是 1_xxx)
    ...Array.from({ length: 5 }, (_, i) => {
      const delays = [125, 125, 125, 125, 500];
      return {
        path: `MOVE/walk.right.slow/B_PoorCondition_1/1_${String(i).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C
    ...Array.from({ length: 3 }, (_, i) => ({
      path: `MOVE/walk.right.slow/PoorCondition_C/PoorCondition_C_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// ========== 掉落动画 (Fall) ==========

/** 向左掉落 - 开心 */
export const FALL_LEFT_HAPPY: AnimationConfig = {
  name: 'fallLeftHappy',
  displayName: '向左掉落(开心)',
  frames: [
    // A
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `MOVE/fall.left/A_Happy/哈皮向左下落_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B
    ...Array.from({ length: 6 }, (_, i) => {
      const delays = [125, 125, 125, 125, 125, 250];
      return {
        path: `MOVE/fall.left/B_Happy/哈皮向左下落_${String(i + 4).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C (FLA + FLB)
    ...Array.from({ length: 9 }, (_, i) => {
      const delay = i === 8 ? 250 : 125;
      return {
        path: `MOVE/fall.left/C_Happy/FLA_${String(i + 10).padStart(3, '0')}_${delay}.png`,
        delay
      };
    }),
    ...Array.from({ length: 14 }, (_, i) => ({
      path: `MOVE/fall.left/C_Happy/FLB_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 向左掉落 - 普通 */
export const FALL_LEFT_NORMAL: AnimationConfig = {
  name: 'fallLeftNormal',
  displayName: '向左掉落(普通)',
  frames: [
    // A
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `MOVE/fall.left/A_Nomal/开始下落，向左_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B
    ...Array.from({ length: 8 }, (_, i) => ({
      path: `MOVE/fall.left/B_Nomal/下落向左循环_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // C (FLA + FLB)
    ...Array.from({ length: 7 }, (_, i) => {
      const delay = i === 6 ? 500 : 125;
      return {
        path: `MOVE/fall.left/C_Nomal/FLA_${String(i).padStart(3, '0')}_${delay}.png`,
        delay
      };
    }),
    ...Array.from({ length: 14 }, (_, i) => ({
      path: `MOVE/fall.left/C_Nomal/FLB_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

/** 向左掉落 - 状态不佳 */
export const FALL_LEFT_POOR: AnimationConfig = {
  name: 'fallLeftPoor',
  displayName: '向左掉落(状态不佳)',
  frames: [
    // A
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `MOVE/fall.left/A_PoorCondition/_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    // B
    ...Array.from({ length: 6 }, (_, i) => {
      const delays = [125, 125, 125, 125, 125, 250];
      return {
        path: `MOVE/fall.left/B_PoorCondition/_${String(i + 4).padStart(3, '0')}_${delays[i]}.png`,
        delay: delays[i]
      };
    }),
    // C (FLA + FLB)
    ...Array.from({ length: 7 }, (_, i) => {
      const delay = i === 6 ? 500 : 125;
      return {
        path: `MOVE/fall.left/C_PoorCondition/FLA_${String(i + 10).padStart(3, '0')}_${delay}.png`,
        delay
      };
    }),
    ...Array.from({ length: 13 }, (_, i) => ({
      path: `MOVE/fall.left/C_PoorCondition/FLB_${String(i + 1).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

// 导出移动动画集合
export const MOVE_ANIMATIONS: Record<string, AnimationConfig> = {
  // 爬墙（7个）
  climbLeftHappy: CLIMB_LEFT_HAPPY,
  climbLeftNormal: CLIMB_LEFT_NORMAL,
  climbLeftPoor: CLIMB_LEFT_POOR,
  climbRightHappy: CLIMB_RIGHT_HAPPY,
  climbRightNormal: CLIMB_RIGHT_NORMAL,
  climbTopLeftHappy: CLIMB_TOP_LEFT_HAPPY,
  climbTopLeftNormal: CLIMB_TOP_LEFT_NORMAL,
  climbTopLeftPoor: CLIMB_TOP_LEFT_POOR,
  
  // 爬行（3个）
  crawlLeftHappy: CRAWL_LEFT_HAPPY,
  crawlLeftNormal: CRAWL_LEFT_NORMAL,
  crawlLeftPoor: CRAWL_LEFT_POOR,
  
  // 行走（6个）
  walkLeftNormal: WALK_LEFT_NORMAL,
  walkRightNormal: WALK_RIGHT_NORMAL,
  walkLeftFaster: WALK_LEFT_FASTER,
  walkRightFaster: WALK_RIGHT_FASTER,
  walkLeftSlow: WALK_LEFT_SLOW,
  walkRightSlow: WALK_RIGHT_SLOW,
  
  // 掉落（3个）
  fallLeftHappy: FALL_LEFT_HAPPY,
  fallLeftNormal: FALL_LEFT_NORMAL,
  fallLeftPoor: FALL_LEFT_POOR,
};
