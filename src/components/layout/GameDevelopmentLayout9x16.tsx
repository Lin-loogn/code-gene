/**
 * 9:16模式游戏开发布局组件
 * 单一职责：9:16模式下的专用布局
 */
import React from 'react';
import { ChatPanel } from '@/components/chat';
import { FunctionButtons } from '@/components/game-panel/FunctionButtons';
import { GameDisplay9x16 } from '@/components/game-panel/GameDisplay9x16';
import { GameAssets } from '@/components/game-panel/GameAssets';
import { useUIStore } from '@/store/useUIStore';

export const GameDevelopmentLayout9x16: React.FC = () => {
  const { activeTab } = useUIStore();

  return (
    <div className="flex-1 flex overflow-hidden px-6 relative z-10">
      {/* 左侧聊天面板 - 占据剩余宽度，保持上下边距 */}
      <div className="flex-1 flex-shrink-0 py-6">
        <ChatPanel />
      </div>
      
      {/* 中间功能按钮区域 - 固定宽度，保持上下边距 */}
      <div className="w-[120px] flex-shrink-0 flex items-center justify-center py-6">
        <FunctionButtons />
      </div>
      
      {/* 右侧游戏展示区域 - 固定尺寸468×864，无上下边距 */}
      <div className="flex-shrink-0 overflow-hidden flex items-center justify-center">
        {activeTab === 'game' && <GameDisplay9x16 />}
        {activeTab === 'assets' && <GameAssets />}
      </div>
    </div>
  );
};
