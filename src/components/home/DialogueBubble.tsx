/**
 * 对话气泡组件
 * 单一职责：展示对话气泡样式的内容
 */
import React from 'react';

interface DialogueBubbleProps {
  message: string;
  showTail?: boolean;
}

export const DialogueBubble: React.FC<DialogueBubbleProps> = ({ 
  message,
  showTail = true 
}) => {
  return (
    <div className="relative mb-6 sm:mb-8 lg:mb-12 animate-float">
      <div className="bg-gradient-to-br from-yellow-100 via-amber-50 to-orange-100 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border-3 sm:border-4 border-yellow-300 relative overflow-hidden">
        {/* 背景光晕效果 */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-200/30 to-transparent animate-pulse"></div>
        
        {/* 装饰图标 */}
        <div className="absolute top-3 sm:top-4 right-4 sm:right-6 text-xl sm:text-2xl animate-bounce delay-500">
          <span className="text-yellow-500">✨</span>
        </div>
        <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6 text-lg sm:text-xl animate-pulse delay-1000">
          <span className="text-orange-400">❓</span>
        </div>
        
        <div className="relative z-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-800 mb-3 sm:mb-4 leading-relaxed">
            {message}
          </h2>
          
          {/* 装饰线条 */}
          <div className="flex justify-center">
            <div className="w-24 sm:w-28 lg:w-32 h-1 sm:h-1.5 bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 rounded-full shadow-sm"></div>
          </div>
          
          {/* 眨眼星星装饰 */}
          <div className="flex justify-center mt-3 sm:mt-4 gap-1.5 sm:gap-2">
            <span className="text-base sm:text-lg animate-pulse">⭐</span>
            <span className="text-base sm:text-lg animate-pulse delay-300">⭐</span>
            <span className="text-base sm:text-lg animate-pulse delay-600">⭐</span>
          </div>
        </div>
        
        {/* 气泡尾巴 - 在小屏幕上隐藏 */}
        {showTail && (
          <div className="hidden lg:block absolute -left-6 top-1/2 -translate-y-1/2">
            <div className="w-0 h-0 border-t-[24px] border-t-transparent border-b-[24px] border-b-transparent border-r-[28px] border-r-yellow-300"></div>
            <div className="w-0 h-0 border-t-[20px] border-t-transparent border-b-[20px] border-b-transparent border-r-[24px] border-r-yellow-100 absolute top-1/2 -translate-y-1/2 left-1"></div>
          </div>
        )}
      </div>
    </div>
  );
};

