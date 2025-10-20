/**
 * 页面标题组件
 * 单一职责：展示页面标题和副标题
 */
import React from 'react';

interface PageTitleProps {
  title: string;
  subtitle?: string;
}

export const PageTitle: React.FC<PageTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="flex-shrink-0 text-center pt-6 sm:pt-8 lg:pt-12 pb-4 sm:pb-6 lg:pb-8 relative z-10">
      <div className="flex items-center justify-center mb-2 sm:mb-3 lg:mb-4">
        <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
          {title}
        </h1>
      </div>
      
      {subtitle && (
        <p className="text-base sm:text-lg lg:text-xl text-gray-500 font-medium max-w-xl sm:max-w-2xl mx-auto leading-relaxed px-4">
          {subtitle}
        </p>
      )}
      
      {/* 装饰线条 */}
      <div className="flex justify-center mt-2 sm:mt-3 lg:mt-4">
        <div className="w-24 sm:w-28 lg:w-32 h-0.5 sm:h-0.5 lg:h-1 bg-gradient-to-r from-sky-400 via-purple-400 to-pink-400 rounded-full opacity-60"></div>
      </div>
    </div>
  );
};

