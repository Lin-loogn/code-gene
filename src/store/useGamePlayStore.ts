/**
 * 游戏游玩状态管理
 */
import { create } from 'zustand';
import { GamePlayState, MascotAnimation, GamePlayData, GamePlayControls } from '@/types';
import { GameLibraryItem } from '@/types';
import { getRandomDialogue } from '@/utils/gameDialogues';

interface GamePlayStore {
  // 游戏基础信息
  currentGame: GameLibraryItem | null;
  gameState: GamePlayState;
  
  // 控制状态
  controls: GamePlayControls;
  isLoading: boolean;
  
  // 游戏数据
  gameData: GamePlayData;
  
  // 对话状态
  currentDialogue: string;
  mascotAnimation: MascotAnimation;
  
  // Actions
  setCurrentGame: (game: GameLibraryItem | null) => void;
  setGameState: (state: GamePlayState) => void;
  togglePause: () => void;
  toggleSound: () => void;
  toggleFullscreen: () => void;
  restartGame: () => void;
  updateGameData: (data: Partial<GamePlayData>) => void;
  setDialogue: (message: string) => void;
  setMascotAnimation: (animation: MascotAnimation) => void;
  resetGamePlay: () => void;
}

const initialGameData: GamePlayData = {
  score: 0,
  lives: 3,
  level: 1,
  timeElapsed: 0,
  combo: 0,
};

const initialControls: GamePlayControls = {
  pause: false,
  muted: false,
  fullscreen: false,
};

export const useGamePlayStore = create<GamePlayStore>((set, get) => ({
  // 初始状态
  currentGame: null,
  gameState: 'loading',
  controls: initialControls,
  isLoading: true,
  gameData: initialGameData,
  currentDialogue: '游戏正在加载中...稍等一下下哦！⏳',
  mascotAnimation: 'idle',
  
  // 设置当前游戏
  setCurrentGame: (game) => set({ currentGame: game }),
  
  // 设置游戏状态
  setGameState: (state) => {
    const dialogue = getRandomDialogue(state);
    let animation: MascotAnimation = 'idle';
    
    // 根据游戏状态设置吉祥物动画
    switch (state) {
      case 'loading':
        animation = 'idle';
        break;
      case 'ready':
      case 'playing':
        animation = 'cheering';
        break;
      case 'paused':
        animation = 'idle';
        break;
      case 'gameOver':
        animation = 'sad';
        break;
      case 'victory':
        animation = 'celebrating';
        break;
    }
    
    set({ 
      gameState: state, 
      currentDialogue: dialogue,
      mascotAnimation: animation,
      isLoading: state === 'loading'
    });
  },
  
  // 切换暂停
  togglePause: () => {
    const { controls } = get();
    const newPauseState = !controls.pause;
    const newGameState = newPauseState ? 'paused' : 'playing';
    
    set({ 
      controls: { ...controls, pause: newPauseState },
      gameState: newGameState
    });
    
    // 更新对话
    const dialogue = getRandomDialogue(newGameState);
    set({ currentDialogue: dialogue });
  },
  
  // 切换音效
  toggleSound: () => {
    const { controls } = get();
    set({ 
      controls: { ...controls, muted: !controls.muted }
    });
  },
  
  // 切换全屏
  toggleFullscreen: () => {
    const { controls } = get();
    const newFullscreenState = !controls.fullscreen;
    
    set({ 
      controls: { ...controls, fullscreen: newFullscreenState }
    });
    
    // 实际全屏API调用
    if (newFullscreenState) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  },
  
  // 重启游戏
  restartGame: () => {
    set({ 
      gameData: initialGameData,
      gameState: 'ready',
      currentDialogue: getRandomDialogue('ready'),
      mascotAnimation: 'cheering',
      controls: { ...get().controls, pause: false }
    });
  },
  
  // 更新游戏数据
  updateGameData: (data) => {
    set({ 
      gameData: { ...get().gameData, ...data }
    });
  },
  
  // 设置对话
  setDialogue: (message) => set({ currentDialogue: message }),
  
  // 设置吉祥物动画
  setMascotAnimation: (animation) => set({ mascotAnimation: animation }),
  
  // 重置游戏游玩状态
  resetGamePlay: () => {
    set({
      currentGame: null,
      gameState: 'loading',
      controls: initialControls,
      isLoading: true,
      gameData: initialGameData,
      currentDialogue: '游戏正在加载中...稍等一下下哦！⏳',
      mascotAnimation: 'idle',
    });
  },
}));

