/**
 * 吉祥物动画组件
 * 单一职责：显示企鹅动画形象
 */
import React from 'react';
import { MascotAnimation } from '@/types/gameplay';
import qieImage from '@/assets/images/qie.jpg';

interface GameMascotAvatarProps {
  animation?: MascotAnimation;
  size?: 'sm' | 'md' | 'lg';
}

export const GameMascotAvatar: React.FC<GameMascotAvatarProps> = ({ 
  animation = 'idle',
  size = 'md'
}) => {
  // 尺寸映射
  const sizeMap = {
    sm: 'w-32 h-32',
    md: 'w-48 h-48',
    lg: 'w-64 h-64',
  };
  
  // 动画样式映射
  const animationStyles = {
    idle: 'animate-float',
    talking: 'animate-bounce-subtle',
    cheering: 'animate-bounce',
    celebrating: 'animate-bounce scale-110',
    sad: 'opacity-80',
  };
  
  return (
    <div className="relative flex items-center justify-center">
      {/* 光晕背景 */}
      <div className={`absolute inset-0 ${sizeMap[size]} rounded-full bg-gradient-to-br from-sky-200/40 via-cyan-200/30 to-blue-200/40 blur-xl animate-pulse`}></div>
      
      {/* 吉祥物图片 */}
      <div className={`relative ${sizeMap[size]} rounded-full overflow-hidden shadow-2xl bg-gradient-to-br from-sky-100 via-cyan-50 to-blue-100 ${animationStyles[animation]} border-6 border-white/80`}>
        <img 
          src={qieImage} 
          alt="游戏小助手" 
          className="w-full h-full object-cover"
          draggable={false}
        />
        
        {/* 内部光晕 */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/20 rounded-full"></div>
      </div>
      
      {/* 庆祝特效 */}
      {animation === 'celebrating' && (
        <>
          <div className="absolute -top-2 -right-2 text-3xl animate-bounce">🎉</div>
          <div className="absolute -top-2 -left-2 text-3xl animate-bounce delay-300">✨</div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-3xl animate-bounce delay-500">🏆</div>
        </>
      )}
      
      {/* 加油特效 */}
      {animation === 'cheering' && (
        <>
          <div className="absolute -top-2 -right-2 text-2xl animate-bounce">💪</div>
          <div className="absolute -top-2 -left-2 text-2xl animate-bounce delay-300">⭐</div>
        </>
      )}
    </div>
  );
};

