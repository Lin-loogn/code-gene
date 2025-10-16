import React from 'react';
import { useNavigate } from 'react-router-dom';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-light">
      {/* 主内容区 - 不使用顶部导航栏 */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <div className="text-8xl mb-8">🏠</div>
          <h2 className="text-6xl font-bold text-dark mb-4">首页</h2>
          <div className="text-4xl font-bold text-primary mb-8">欢迎来到代码游戏智能体</div>
          <p className="text-xl text-gray-600 max-w-md mx-auto mb-8">
            在这里开始您的游戏开发之旅
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/select')}
              className="px-8 py-4 bg-primary text-white text-xl font-bold rounded-2xl shadow-lg hover:bg-primary/90 hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              🏆 游戏库
            </button>
            <button
              onClick={() => navigate('/development')}
              className="px-8 py-4 bg-accent text-white text-xl font-bold rounded-2xl shadow-lg hover:bg-accent/90 hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              🚀 游戏开发
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
