/**
 * 主布局组件
 * 单一职责：作为应用的根布局容器
 * 
 * 注意：此组件已被 GameDevelopmentPage 替代
 * 保留用于未来可能的多页面路由支持
 */
import React from 'react';
import { GameDevelopmentPage } from '@/pages/GameDevelopmentPage';

export const MainLayout: React.FC = () => {
  return <GameDevelopmentPage />;
};

