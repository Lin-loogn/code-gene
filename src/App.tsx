/**
 * 应用根组件
 * 单一职责：应用入口，配置路由系统
 */
import React from 'react';
import { BrowserRouter as Router, useRoutes } from 'react-router-dom';
import { routes } from '@/routes';
import { useRealPreloader } from '@/hooks/useRealPreloader';
import { GlobalMascot } from '@/components/mascot/GlobalMascot';

/**
 * 路由容器组件
 */
const AppRoutes: React.FC = () => {
  const element = useRoutes(routes);
  return element;
};

/**
 * 应用根组件
 */
const App: React.FC = () => {
  // 后台静默预加载（不阻塞页面渲染）
  useRealPreloader();

  return (
    <Router>
      <AppRoutes />
      {/* 全局吉祥物 - 跨页面连续存在 */}
      <GlobalMascot />
    </Router>
  );
};

export default App;