import type { AnimationConfig } from './idle';


export const BDAY_COMPLETE: AnimationConfig = {
  name: 'bdayComplete',
  displayName: '生日庆祝',
  frames: [
    // A - 开始阶段（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `BDay/A/A_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    
    // B - 庆祝Loop阶段（45帧）
    ...Array.from({ length: 45 }, (_, i) => ({
      path: `BDay/B/B_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
    
    // C - 结束阶段（4帧）
    ...Array.from({ length: 4 }, (_, i) => ({
      path: `BDay/C/C_${String(i).padStart(3, '0')}_125.png`,
      delay: 125
    })),
  ],
  loop: false,
};

export const BDAY_ANIMATIONS: Record<string, AnimationConfig> = {
  bdayComplete: BDAY_COMPLETE,
};
