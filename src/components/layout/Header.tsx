/**
 * 头部导航组件
 * 单一职责：展示应用标题和导航
 */
import React from 'react';
import { Gamepad2, Home, Star, Trophy, HelpCircle, Bell } from 'lucide-react';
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
    <header className="flex-shrink-0 bg-gradient-to-r from-primary via-primary to-primary-600 border-b-4 border-secondary px-8 py-4 shadow-lg z-50">
      <div className="flex items-center justify-between">
        {/* Logo和标题 */}
        <div className="flex items-center gap-4">
          <div className="text-white text-3xl animate-bounce-subtle">
            <Gamepad2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-white drop-shadow-md">代码游戏智能体</h1>
        </div>
        
        {/* 快速导航 */}
        <nav className="hidden md:flex items-center space-x-4">
          <NavButton 
            icon={Home} 
            label="首页" 
            active={isActive('/') || isActive('/home')}
            onClick={() => handleNavigation('/')}
          />
          <NavButton 
            icon={Trophy} 
            label="游戏库" 
            active={isActive('/select')}
            onClick={() => handleNavigation('/select')}
          />
          <NavButton 
            icon={Star} 
            label="游戏开发" 
            active={isActive('/development')}
            onClick={() => handleNavigation('/development')}
          />
          <NavButton 
            icon={HelpCircle} 
            label="帮助" 
            active={isActive('/help')}
            onClick={() => handleNavigation('/help')}
          />
        </nav>
        
        {/* 用户区域 */}
        <div className="flex items-center gap-4">
          <button className="bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all">
            <Bell className="w-5 h-5 text-dark" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full border-3 border-white shadow-md bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-bold">
              小
            </div>
            <span className="hidden md:inline font-bold text-white">小明</span>
          </div>
        </div>
      </div>
    </header>
  );
};

// 导航按钮组件
interface NavButtonProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ icon: Icon, label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm
        transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5
        ${active 
          ? 'bg-white text-dark' 
          : 'bg-white/80 hover:bg-white text-dark'
        }
      `}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
};

