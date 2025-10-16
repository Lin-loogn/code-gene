/**
 * 应用根组件
 * 单一职责：应用入口，整合主布局
 */
import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';

const App: React.FC = () => {
  return <MainLayout />;
};

export default App;



