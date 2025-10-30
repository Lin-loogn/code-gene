/**
 * 吉祥物动画渲染组件
 * 单一职责：渲染当前帧的动画图片
 */
import React from 'react';
import type { AnimationConfig } from './animations/idle';

interface MascotAnimationRendererProps {
  currentAnimation: AnimationConfig | null;
  currentAnimationKey: string;
  currentFrame: number;
  loadedImages: Record<string, Record<number, string>>;
  isLoadingAnimation: boolean;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
}

export const MascotAnimationRenderer: React.FC<MascotAnimationRendererProps> = ({
  currentAnimation,
  currentAnimationKey,
  currentFrame,
  loadedImages,
  isLoadingAnimation,
  onClick,
  className = ''
}) => {
  const renderCurrentFrame = () => {
    if (!currentAnimation) {
      return (
        <div className="w-full h-full flex items-center justify-center">
          <div className="animate-pulse text-purple-400 text-sm">加载中...</div>
        </div>
      );
    }

    const animImages = loadedImages[currentAnimationKey];
    const imageUrl = animImages?.[currentFrame];

    if (!imageUrl) {
      return (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto mb-2"></div>
            <p className="text-xs text-gray-400">加载动画中...</p>
          </div>
        </div>
      );
    }

    return (
      <img 
        src={imageUrl} 
        alt={`${currentAnimation.displayName || currentAnimation.name} ${currentFrame}`}
        className="w-full h-full object-contain"
        style={{ imageRendering: 'crisp-edges' }}
        loading="eager"
      />
    );
  };

  return (
    <div 
      className={`w-64 h-64 hover:scale-105 transition-transform duration-200 select-none relative ${className}`}
      onClick={onClick}
    >
      {renderCurrentFrame()}
      
      {/* 加载遮罩 */}
      {isLoadingAnimation && (
        <div className="absolute inset-0 bg-white bg-opacity-50 flex items-center justify-center rounded-lg">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
        </div>
      )}
    </div>
  );
};
