/**
 * 应用根组件
 * 单一职责：应用入口，配置路由系统
 */
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { GameSelectPage } from '@/pages/GameSelectPage';
import { GameDevelopmentPage } from '@/pages/GameDevelopmentPage';
import { DevelopmentConfigPage } from '@/pages/DevelopmentConfigPage';
import { HelpPage } from '@/pages/HelpPage';
import { GamePlayPage } from '@/pages/GamePlayPage';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* 首页 */}
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        
        {/* 游戏库页面 */}
        <Route path="/select" element={<GameSelectPage />} />
        
        {/* 开发前配置页面 */}
        <Route path="/config" element={<DevelopmentConfigPage />} />
        
        {/* 游戏开发页面 */}
        <Route path="/development" element={<GameDevelopmentPage />} />
        
        {/* 游戏游玩页面 */}
        <Route path="/play/:gameId" element={<GamePlayPage />} />
        
        {/* 帮助页面 */}
        <Route path="/help" element={<HelpPage />} />
        
        {/* 404 页面 - 重定向到首页 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;