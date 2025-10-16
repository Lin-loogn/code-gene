/**
 * 游戏开发页面
 * 单一职责：游戏开发主页面，整合聊天和游戏面板
 */
import React from 'react';
import { Header } from '@/components/layout/Header';
import { ChatPanel } from '@/components/chat';
import { GamePanel } from '@/components/game';

export const GameDevelopmentPage: React.FC = () => {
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

