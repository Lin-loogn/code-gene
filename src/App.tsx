/**
 * 应用根组件
 * 单一职责：应用入口，配置路由系统
 */
import React from 'react';
import { BrowserRouter as Router, useRoutes } from 'react-router-dom';
import { routes } from '@/routes';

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
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
};

export default App;