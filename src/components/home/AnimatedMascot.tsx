/**
 * 动画吉祥物组件
 * 单一职责：展示带动画效果的吉祥物图片
 */
import React from 'react';

interface AnimatedMascotProps {
  imageSrc: string;
  altText?: string;
  caption?: string;
}

export const AnimatedMascot: React.FC<AnimatedMascotProps> = ({ 
  imageSrc, 
  altText = '可爱的小助手',
  caption = 'lolis'
}) => {
  return (
    <div className="flex-shrink-0 relative">
      <div className="relative">
        {/* 柔和光晕背景 */}
        <div className="absolute inset-0 w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full bg-gradient-to-br from-sky-200/40 via-cyan-200/30 to-blue-200/40 blur-xl animate-pulse"></div>
        
        {/* 吉祥物图片 - 带浮动动画和柔和阴影 */}
        <div className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden shadow-2xl bg-gradient-to-br from-sky-100 via-cyan-50 to-blue-100 animate-float border-4 sm:border-5 lg:border-6 border-white/80 backdrop-blur-sm">
          <img 
            src={imageSrc} 
            alt={altText} 
            className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700 filter brightness-105"
            draggable={false}
          />
          
          {/* 内部光晕 */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/20 rounded-full"></div>
        </div>
        
        {/* 装饰元素 - 更多动画效果 */}
        <div className="absolute -top-4 sm:-top-6 lg:-top-8 -right-4 sm:-right-6 lg:-right-8 w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full flex items-center justify-center text-xl sm:text-2xl lg:text-3xl animate-bounce shadow-xl border-2 sm:border-3 lg:border-4 border-white">
          ⭐
        </div>
        <div className="absolute -bottom-3 sm:-bottom-4 lg:-bottom-6 -left-3 sm:-left-4 lg:-left-6 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-pink-300 to-purple-400 rounded-full flex items-center justify-center text-lg sm:text-xl lg:text-2xl animate-pulse shadow-xl border-2 sm:border-2 lg:border-3 border-white">
          💫
        </div>
        <div className="absolute top-4 sm:top-6 lg:top-8 -left-4 sm:-left-6 lg:-left-8 w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-green-300 to-emerald-400 rounded-full flex items-center justify-center text-sm sm:text-base lg:text-xl animate-bounce delay-700 shadow-lg border-1 sm:border-2 border-white">
          ✨
        </div>
        
        {/* 浮动气泡 */}
        <div className="absolute top-1/4 right-0 w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 bg-white/60 rounded-full animate-float delay-1000 shadow-md"></div>
        <div className="absolute bottom-1/3 left-0 w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4 bg-white/40 rounded-full animate-float delay-1500 shadow-sm"></div>
      </div>
      
      {/* 底部文字 - 儿童友好 */}
      {caption && (
        <div className="text-center mt-6">
          <p className="text-gray-600 font-medium text-lg">{caption}</p>
        </div>
      )}
    </div>
  );
};

