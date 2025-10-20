/**
 * 浮动装饰气泡组件
 * 单一职责：提供背景装饰效果
 */
import React from 'react';

export const FloatingBubbles: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-200 rounded-full opacity-40 animate-float"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-pink-200 rounded-full opacity-30 animate-float delay-1000"></div>
      <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-blue-200 rounded-full opacity-25 animate-float delay-2000"></div>
      <div className="absolute bottom-20 right-1/3 w-14 h-14 bg-purple-200 rounded-full opacity-35 animate-float delay-500"></div>
    </div>
  );
};

