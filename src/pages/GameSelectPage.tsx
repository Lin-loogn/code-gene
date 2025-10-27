/**
 * 游戏库页面
 * 单一职责：展示游戏库界面，使用规范化的组件结构
 */
import React from 'react';
import { GameLibraryPage } from '@/components/game-library';

export const GameSelectPage: React.FC = () => {
  return <GameLibraryPage />;
};
