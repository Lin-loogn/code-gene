import React from 'react';
import { GameDisplay } from './GameDisplay.tsx';
import { GameAssets } from './GameAssets.tsx';
import { useUIStore } from '@/store/useUIStore';
import { TABS } from '@/utils/constants';
import { cn } from '@/utils/helpers';
import * as Icons from 'lucide-react';

export const GamePanel: React.FC = () => {
  const { activeTab, setActiveTab } = useUIStore();
  
  return (
    <div className="flex flex-col h-full">
      {/* Tab按钮组 - 童趣风格 */}
      <div className="flex justify-center mb-5 mt-10">
        {TABS.map((tab, index) => {
          const Icon = (Icons as any)[tab.icon];
          const isActive = activeTab === tab.key;
          
          return (
            <React.Fragment key={tab.key}>
              <button
                onClick={() => !tab.disabled && setActiveTab(tab.key)}
                disabled={tab.disabled}
                className={cn(
                  'px-4 py-2 rounded-full font-bold text-sm transition-all duration-300 flex items-center gap-2 shadow-md',
                  isActive && 'bg-primary text-white',
                  !isActive && !tab.disabled && 'bg-white text-dark hover:bg-gray-100',
                  tab.disabled && 'bg-white text-dark/40 cursor-not-allowed'
                )}
              >
                {Icon && <Icon className="w-4 h-4" />}
                <span>{tab.label}</span>
              </button>
              {index < TABS.length - 1 && (
                <div className="w-px h-6 bg-gray-300 mx-3 self-center"></div>
              )}
            </React.Fragment>
          );
        })}
      </div>
      
      {/* Tab内容 - 游戏展示区 */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'game' && <GameDisplay />}
        {activeTab === 'assets' && <GameAssets />}
        {activeTab === 'code' && (
          <div className="flex flex-col items-center justify-center h-full bg-white rounded-3xl shadow-xl border-4 border-secondary text-gray-400">
            <div className="text-6xl mb-4">🚧</div>
            <p className="text-lg font-bold text-dark">游戏源码功能将在后续实现</p>
          </div>
        )}
      </div>
    </div>
  );
};

