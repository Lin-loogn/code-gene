/**
 * 吉祥物全局状态管理
 * 单一职责：管理吉祥物的全局位置和动画状态，实现跨页面连续性
 */
import { create } from 'zustand';

export interface MascotPosition {
  x: number;
  y: number;
}

interface MascotStore {
  // 全局位置
  globalPosition: MascotPosition;
  // 是否正在过渡
  isTransitioning: boolean;
  // 当前页面
  currentScene: string;
  
  // 操作
  setGlobalPosition: (position: MascotPosition) => void;
  setTransitioning: (transitioning: boolean) => void;
  setCurrentScene: (scene: string) => void;
  
  // 页面切换时的位置过渡
  transitionToScene: (scene: string, targetPosition: MascotPosition) => void;
}

export const useMascotStore = create<MascotStore>((set) => ({
  globalPosition: { 
    x: typeof window !== 'undefined' ? (window.innerWidth / 2) - 128 : 0,
    y: typeof window !== 'undefined' ? (window.innerHeight / 2) - 128 : 0
  },
  isTransitioning: false,
  currentScene: 'home',
  
  setGlobalPosition: (position) => {
    set({ globalPosition: position });
  },
  
  setTransitioning: (transitioning) => {
    set({ isTransitioning: transitioning });
  },
  
  setCurrentScene: (scene) => {
    set({ currentScene: scene });
  },
  
  transitionToScene: (scene, targetPosition) => {
    set({ 
      isTransitioning: true,
      currentScene: scene 
    });
    
    // 开始过渡动画
    setTimeout(() => {
      set({ 
        globalPosition: targetPosition,
        isTransitioning: false 
      });
    }, 100);
  },
}));

