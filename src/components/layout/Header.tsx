/**
 * 头部导航组件
 * 单一职责：展示应用标题和导航
 */
import React from 'react';
import { Gamepad2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  // 根据当前路径确定哪个按钮应该激活
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="flex-shrink-0 bg-gradient-to-r from-sky-400 via-blue-400 to-cyan-400 border-b-4 border-sky-500 px-8 py-3 shadow-xl z-50 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-2 left-20 text-3xl animate-pulse">⚙️</div>
        <div className="absolute top-3 right-1/4 text-2xl animate-bounce delay-500">⭐</div>
        <div className="absolute bottom-2 left-1/3 text-3xl animate-pulse delay-1000">🚀</div>
      </div>
      
      <div className="flex items-center justify-between relative z-10">
        {/* Logo和标题 */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl animate-bounce-subtle border-2 border-white/50">
            <Gamepad2 className="w-7 h-7 text-sky-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white drop-shadow-lg font-kids">代码游戏智能体</h1>
            <p className="text-xs text-white/90 font-medium">✨ 让创意变成现实 ✨</p>
          </div>
        </div>
        
        {/* 快速导航 - 绝对居中 */}
        <nav className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-3">
          <NavButton 
            label="🏠 首页" 
            active={isActive('/') || isActive('/home')}
            onClick={() => handleNavigation('/')}
          />
          <NavButton 
            label="🎮 游戏盒子" 
            active={isActive('/select')}
            onClick={() => handleNavigation('/select')}
          />
          <NavButton 
            label="✨ 魔法工坊" 
            active={isActive('/development')}
            onClick={() => handleNavigation('/development')}
          />
          <NavButton 
            label="🤔 小助手" 
            active={isActive('/help')}
            onClick={() => handleNavigation('/help')}
          />
        </nav>
        
        {/* 右侧：开发工具 */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNavigation('/animation-test')}
            className={`
              px-4 py-2 rounded-full font-medium text-sm
              transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 border-2
              ${isActive('/animation-test')
                ? 'bg-purple-500 text-white border-purple-500' 
                : 'bg-white/90 hover:bg-white text-purple-600 border-white/50'
              }
            `}
          >
            🎭 动画测试
          </button>
        </div>
      </div>
    </header>
  );
};

// 导航按钮组件
interface NavButtonProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        px-5 py-2.5 rounded-full font-bold text-base
        transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-110 border-2
        ${active 
          ? 'bg-white text-sky-600 border-white scale-105' 
          : 'bg-white/20 hover:bg-white/30 text-white border-white/30'
        }
      `}
    >
      <span>{label}</span>
    </button>
  );
};

