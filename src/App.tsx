/**
 * 应用根组件
 * 单一职责：应用入口，配置路由系统
 */
import React, { useMemo } from 'react';
import { BrowserRouter as Router, useRoutes, useLocation } from 'react-router-dom';
import { routes } from '@/routes';
import { EnhancedMascot } from '@/components/mascot/EnhancedMascot';
import { useMascotPosition } from '@/hooks/useMascotPosition';
import type { Scene } from '@/components/mascot/types';

/**
 * 路由容器组件
 */
const AppRoutes: React.FC = () => {
  const element = useRoutes(routes);
  const location = useLocation();
  const { position, updatePosition } = useMascotPosition();

  // 根据路由映射场景
  const currentScene: Scene = useMemo(() => {
    const path = location.pathname;
    
    if (path === '/') return 'home';
    if (path === '/select') return 'select';
    if (path === '/config') return 'config';
    if (path === '/development') return 'development';
    if (path.startsWith('/play')) return 'play';
    
    return 'home'; // 默认场景
  }, [location.pathname]);

  return (
    <>
      {/* 页面内容 */}
      {element}
      
      {/* 全局吉祥物 - 浮在所有页面之上 */}
      <EnhancedMascot 
        scene={currentScene}
        initialPosition={position}
        onPositionChange={updatePosition}
      />
    </>
  );
};

/**
 * 应用根组件
 */
const App: React.FC = () => {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
};

export default App;