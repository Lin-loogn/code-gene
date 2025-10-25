/**
 * 开发配置状态管理
 * 单一职责：管理游戏开发前的配置参数
 */
import { create } from 'zustand';
import { DevelopmentConfig, GameType, GameStyle, GameOrientation, GameControl } from '@/types';

interface DevelopmentConfigStore {
  // 状态
  config: DevelopmentConfig | null;
  isConfigComplete: boolean;
  
  // 操作
  setConfig: (config: DevelopmentConfig) => void;
  updateConfig: (partialConfig: Partial<DevelopmentConfig>) => void;
  clearConfig: () => void;
  
  // 便捷方法
  setGameType: (gameType: GameType) => void;
  setGameStyle: (gameStyle: GameStyle) => void;
  setGameOrientation: (gameOrientation: GameOrientation) => void;
  setGameControl: (gameControl: GameControl) => void;
  
  // 检查配置完整性
  checkConfigComplete: () => boolean;
}

export const useDevelopmentConfigStore = create<DevelopmentConfigStore>((set, get) => ({
  config: null,
  isConfigComplete: false,
  
  setConfig: (config: DevelopmentConfig) => {
    set({ 
      config,
      isConfigComplete: true
    });
  },
  
  updateConfig: (partialConfig: Partial<DevelopmentConfig>) => {
    const { config } = get();
    if (config) {
      const newConfig = { ...config, ...partialConfig };
      const isComplete = newConfig.gameType !== undefined &&
                        newConfig.gameStyle !== undefined &&
                        newConfig.gameOrientation !== undefined &&
                        newConfig.gameControl !== undefined;
      set({ 
        config: newConfig,
        isConfigComplete: isComplete
      });
    } else {
      // 如果当前没有配置，创建一个新的
      const newConfig = {
        gameType: partialConfig.gameType || 'other',
        gameStyle: partialConfig.gameStyle || 'other',
        gameOrientation: partialConfig.gameOrientation || 'landscape',
        gameControl: partialConfig.gameControl || 'other',
        ...partialConfig
      } as DevelopmentConfig;
      
      const isComplete = newConfig.gameType !== undefined &&
                        newConfig.gameStyle !== undefined &&
                        newConfig.gameOrientation !== undefined &&
                        newConfig.gameControl !== undefined;
      
      set({ 
        config: newConfig,
        isConfigComplete: isComplete
      });
    }
  },
  
  clearConfig: () => {
    set({ 
      config: null,
      isConfigComplete: false
    });
  },
  
  setGameType: (gameType: GameType) => {
    get().updateConfig({ gameType });
  },
  
  setGameStyle: (gameStyle: GameStyle) => {
    get().updateConfig({ gameStyle });
  },
  
  setGameOrientation: (gameOrientation: GameOrientation) => {
    get().updateConfig({ gameOrientation });
  },
  
  setGameControl: (gameControl: GameControl) => {
    get().updateConfig({ gameControl });
  },
  
  checkConfigComplete: () => {
    const { config } = get();
    return config !== null && 
           config.gameType !== undefined &&
           config.gameStyle !== undefined &&
           config.gameOrientation !== undefined &&
           config.gameControl !== undefined;
  },
}));
