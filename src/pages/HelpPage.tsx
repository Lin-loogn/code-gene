import React from 'react';
import { Header } from '@/components/layout/Header';

export const HelpPage: React.FC = () => {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-light">
      {/* 头部 - 复用顶部导航栏 */}
      <Header />
      
      {/* 主内容区 */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <div className="text-8xl mb-8">❓</div>
          <h2 className="text-6xl font-bold text-dark mb-4">帮助页面</h2>
          <div className="text-4xl font-bold text-primary mb-8">待开发</div>
          <p className="text-xl text-gray-600 max-w-md mx-auto">
            这里将来会提供使用说明和帮助文档
          </p>
        </div>
      </div>
    </div>
  );
};
