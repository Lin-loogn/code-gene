/**
 * 游戏切换按钮组件
 * 单一职责：处理"我的游戏"和"系统游戏"的切换
 */
import React from 'react';
import { GameLibraryType } from '@/types';

interface GameTabButtonsProps {
  activeTab: GameLibraryType;
  onTabChange: (tab: GameLibraryType) => void;
}

export const GameTabButtons: React.FC<GameTabButtonsProps> = ({
  activeTab,
  onTabChange
}) => {
  const tabs: { key: GameLibraryType; label: string }[] = [
    { key: 'my', label: '我的游戏' },
    { key: 'system', label: '系统游戏' }
  ];

  return (
    <div className="bg-white rounded-2xl p-1 shadow-lg border-2 border-cyan-200 overflow-hidden">
      <div className="flex relative">
        {/* 背景滑动条 */}
        <div 
          className={`absolute top-1 bottom-1 w-1/2 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-xl transition-transform duration-300 ease-in-out ${
            activeTab === 'system' ? 'translate-x-full' : 'translate-x-0'
          }`}
        />
        
        {/* 按钮 */}
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={`relative flex-1 py-3 px-6 text-sm font-bold transition-all duration-300 ${
              activeTab === tab.key
                ? 'text-white' // 激活状态：白色文字
                : 'text-gray-500 hover:text-gray-700' // 非激活状态：灰色文字
            }`}
          >
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
