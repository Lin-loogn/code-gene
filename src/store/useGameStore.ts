/**
 * 游戏状态管理
 * 单一职责：管理游戏相关的全局状态
 */
import { create } from 'zustand';
import { GameConfig, GameStatus, GameRuntime } from '@/types';

interface GameStore {
  // 状态
  currentGame: GameRuntime | null;
  gameHistory: GameConfig[];
  
  // 操作
  setCurrentGame: (game: GameConfig) => void;
  updateGameStatus: (status: GameStatus, error?: string) => void;
  addToHistory: (game: GameConfig) => void;
  clearCurrentGame: () => void;
  
  // 扩展点：未来可能需要的操作
  loadGameFromHistory: (gameId: string) => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  currentGame: null,
  gameHistory: [],
  
  setCurrentGame: (game: GameConfig) => {
    set({
      currentGame: {
        id: game.id,
        config: game,
        status: 'idle',
      },
    });
  },
  
  updateGameStatus: (status: GameStatus, error?: string) => {
    const { currentGame } = get();
    if (currentGame) {
      set({
        currentGame: {
          ...currentGame,
          status,
          error,
        },
      });
    }
  },
  
  addToHistory: (game: GameConfig) => {
    set((state) => ({
      gameHistory: [game, ...state.gameHistory],
    }));
  },
  
  clearCurrentGame: () => {
    set({ currentGame: null });
  },
  
  loadGameFromHistory: (gameId: string) => {
    const { gameHistory } = get();
    const game = gameHistory.find(g => g.id === gameId);
    if (game) {
      get().setCurrentGame(game);
    }
  },
}));



