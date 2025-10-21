/**
 * UI状态管理
 * 单一职责：管理UI相关的全局状态
 */
import { create } from 'zustand';
import { TabType } from '@/types';

interface UIStore {
  // 状态
  activeTab: TabType;
  isSidebarCollapsed: boolean;
  gameAspectRatio: '16:9' | '9:16';
  
  // 操作
  setActiveTab: (tab: TabType) => void;
  toggleSidebar: () => void;
  setGameAspectRatio: (ratio: '16:9' | '9:16') => void;
  
  // 扩展点：未来可能需要的UI状态
  theme?: 'light' | 'dark';
  setTheme?: (theme: 'light' | 'dark') => void;
}

export const useUIStore = create<UIStore>((set) => ({
  activeTab: 'game',
  isSidebarCollapsed: false,
  gameAspectRatio: '16:9',
  
  setActiveTab: (tab) => {
    set({ activeTab: tab });
  },
  
  toggleSidebar: () => {
    set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed }));
  },
  
  setGameAspectRatio: (ratio) => {
    set({ gameAspectRatio: ratio });
  },
}));



