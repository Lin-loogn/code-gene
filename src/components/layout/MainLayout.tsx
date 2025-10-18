/**
 * 主布局组件
 * 单一职责：组织整体页面布局（头部、左侧聊天、右侧游戏）
 */
import React from 'react';
import { Header } from './Header';
import { ChatPanel } from '@/components/chat/ChatPanel';
import { GamePanel } from '@/components/game-panel/GamePanel';

export const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-light">
      {/* 头部 */}
      <Header />
      
      {/* 主内容区 */}
      <div className="flex-1 flex overflow-hidden gap-8 p-8">
        {/* 左侧聊天面板 - 固定宽度 */}
        <div className="w-[400px] flex-shrink-0">
          <ChatPanel />
        </div>
        
        {/* 分隔线 */}
        <div className="w-0.5 bg-secondary/30 self-stretch mx-4"></div>
        
        {/* 右侧游戏面板 - 自适应宽度 */}
        <div className="flex-1 overflow-hidden">
          <GamePanel />
        </div>
      </div>
    </div>
  );
};

