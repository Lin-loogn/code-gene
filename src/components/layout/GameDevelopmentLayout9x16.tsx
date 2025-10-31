/**
 * 9:16模式游戏开发布局组件
 * 单一职责：9:16模式下的专用布局
 */
import React from 'react';
import { ChatPanel } from '@/components/chat';
import { GamePanel9x16 } from '@/components/game-panel/GamePanel9x16';

interface GameDevelopmentLayout9x16Props {
  focusedPanel?: 'chat' | 'game' | null;
  onPanelFocus?: (panel: 'chat' | 'game') => void;
}

export const GameDevelopmentLayout9x16: React.FC<GameDevelopmentLayout9x16Props> = ({
  focusedPanel,
  onPanelFocus,
}) => {

  return (
    <div className="flex-1 flex overflow-hidden gap-[30px] pl-[30px] pr-[30px] relative z-10">
      {/* 左侧聊天面板 - 占据剩余宽度，保持上下边距 */}
      <div 
        className={`flex-1 flex-shrink-0 py-6 relative transition-all duration-300 ${
          focusedPanel === 'chat' 
            ? 'opacity-100' 
            : 'opacity-50 blur-[1px]'
        }`}
        onClick={() => onPanelFocus?.('chat')}
        style={{ cursor: 'pointer' }}
      >
        <ChatPanel />
      </div>
      
      {/* 右侧游戏面板 - 包含游戏展示和右侧信息栏的整体容器 */}
      <div 
        className={`flex-shrink-0 py-6 relative transition-all duration-300 ${
          focusedPanel === 'game' 
            ? 'opacity-100' 
            : 'opacity-50 blur-[1px]'
        }`}
        onClick={() => onPanelFocus?.('game')}
        data-panel-container="game"
        style={{ cursor: 'pointer' }}
      >
        <GamePanel9x16 />
      </div>
    </div>
  );
};
