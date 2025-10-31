/**
 * 9:16模式游戏面板组件
 * 单一职责：9:16模式下的游戏整体容器，包含游戏展示区和右侧信息栏
 */
import React from 'react';
import { FunctionButtons } from './FunctionButtons';
import { GameDisplay9x16 } from './GameDisplay9x16';
import { GameAssets } from './GameAssets';
import { useUIStore } from '@/store/useUIStore';

export const GamePanel9x16: React.FC = () => {
  const { activeTab } = useUIStore();

  return (
    <div className="flex flex-row h-full bg-gradient-to-br from-white via-sky-50 to-blue-50 rounded-[32px] shadow-2xl overflow-hidden relative">
      {/* 背景装饰星星 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-8 right-16 text-3xl animate-pulse">⭐</div>
        <div className="absolute top-24 left-12 text-2xl animate-bounce delay-500">✨</div>
        <div className="absolute bottom-32 right-24 text-3xl animate-pulse delay-1000">🌟</div>
        <div className="absolute bottom-16 left-20 text-2xl animate-bounce delay-1500">💫</div>
      </div>
      
      {/* 左侧：游戏展示部分 - 自适应宽度 */}
      <div className="flex-1 overflow-hidden relative z-10">
        {activeTab === 'game' && <GameDisplay9x16 />}
        {activeTab === 'assets' && <GameAssets />}
      </div>
      
      {/* 右侧：信息栏 - 包含功能按钮组（竖向排列） */}
      <div className="w-20 flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-purple-400 via-pink-400 to-rose-400 border-l-4 border-purple-500 relative z-10">
        <FunctionButtons />
      </div>
    </div>
  );
};

