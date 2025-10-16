/**
 * 应用根组件
 * 单一职责：应用入口，配置路由系统
 */
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GameSelectePage } from '@/pages/GameSelectePage';
import { GameDevelopmentPage } from '@/pages/GameDevelopmentPage';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* 默认重定向到游戏开发页面 */}
        <Route path="/" element={<Navigate to="/development" replace />} />
        
        {/* 游戏开发页面 */}
        <Route path="/development" element={<GameDevelopmentPage />} />
        
        {/* 游戏库页面 */}
        <Route path="/gameselect" element={<GameSelectePage />} />
        
        {/* 其他页面路由（预留） */}
        {/* <Route path="/library" element={<GameLibraryPage />} /> */}
        {/* <Route path="/help" element={<HelpPage />} /> */}
        
        {/* 404 页面 */}
        <Route path="*" element={<Navigate to="/select" replace />} />
      </Routes>
    </Router>
  );
};

export default App;