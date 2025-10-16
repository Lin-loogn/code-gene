/**
 * 游戏库页面
 * 单一职责：展示游戏库界面
 */
import React from 'react';
import { Header } from '@/components/layout/Header';

export const GameSelectePage: React.FC = () => {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-light">
      {/* 头部 - 复用游戏开发页面的导航栏 */}
      <Header />
      
      {/* 主内容区 - 游戏库 */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <div className="text-8xl mb-8">🏆</div>
          <h2 className="text-6xl font-bold text-dark mb-4">游戏库</h2>
          <div className="text-4xl font-bold text-primary mb-8">待开发</div>
          <p className="text-xl text-gray-600 max-w-md mx-auto mb-8">
            这里将来会展示您创建的所有游戏，让您管理和选择想要编辑的游戏
          </p>
          <button
            onClick={() => window.location.href = '/development'}
            className="px-8 py-4 bg-primary text-white text-xl font-bold rounded-2xl shadow-lg hover:bg-primary/90 hover:shadow-xl transition-all transform hover:-translate-y-1"
          >
            🚀 进入游戏开发
          </button>
        </div>
      </div>
    </div>
  );
};

