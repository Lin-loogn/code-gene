/**
 * 选项卡片组件
 * 单一职责：展示单个可点击的选项卡片
 */
import React from 'react';

export interface OptionCardData {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  color: string;
  bgColor: string;
  borderColor: string;
  disabled?: boolean;
  onClick: () => void;
}

interface OptionCardProps {
  option: OptionCardData;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  animationDelay?: number;
}

export const OptionCard: React.FC<OptionCardProps> = ({ 
  option, 
  isHovered,
  onHover,
  animationDelay = 0
}) => {
  return (
    <button
      onClick={option.onClick}
      disabled={option.disabled}
      onMouseEnter={() => onHover(option.id)}
      onMouseLeave={() => onHover(null)}
      className={`
        group relative w-full p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl shadow-lg border-2 sm:border-3 transition-all duration-500 overflow-hidden
        ${option.disabled 
          ? 'opacity-60 cursor-not-allowed bg-gradient-to-br from-gray-100 to-gray-200 border-gray-300' 
          : `${option.bgColor} ${option.borderColor} hover:shadow-2xl cursor-pointer`
        }
        ${isHovered ? 'transform -translate-y-2 sm:-translate-y-3 scale-102 sm:scale-105' : 'transform translate-y-0 scale-100'}
      `}
      style={{
        animationDelay: `${animationDelay}ms`,
        animation: 'fadeIn 0.6s ease-out forwards',
      }}
    >
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 right-4 w-6 h-6 bg-white rounded-full animate-pulse"></div>
        <div className="absolute bottom-4 left-4 w-4 h-4 bg-white rounded-full animate-bounce delay-500"></div>
      </div>

      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
          {/* 圆形渐变背景图标 */}
          <div className={`
            relative w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center shadow-xl transition-all duration-500 border-3 sm:border-4 border-white
            ${option.disabled 
              ? 'bg-gradient-to-br from-gray-300 to-gray-400' 
              : `bg-gradient-to-br ${option.color} group-hover:scale-110 sm:group-hover:scale-125 group-hover:rotate-6 sm:group-hover:rotate-12 group-hover:shadow-2xl`
            }
          `}>
            <span className="text-2xl sm:text-3xl lg:text-4xl filter drop-shadow-sm">{option.emoji}</span>
            
            {/* 光晕效果 */}
            {!option.disabled && isHovered && (
              <div className="absolute inset-0 rounded-full bg-white opacity-20 animate-ping"></div>
            )}
          </div>
          
          {/* 文字内容 */}
          <div className="text-left flex-1">
            <h3 className={`
              text-lg sm:text-xl lg:text-2xl font-bold mb-1 sm:mb-2 leading-tight
              ${option.disabled ? 'text-gray-500' : 'text-gray-800 group-hover:text-gray-900'}
            `}>
              {option.title}
            </h3>
            <p className={`
              text-sm sm:text-base font-medium
              ${option.disabled ? 'text-gray-400' : 'text-gray-600 group-hover:text-gray-700'}
            `}>
              {option.subtitle}
            </p>
          </div>
        </div>

        {/* 右侧内容 */}
        <div className="flex items-center flex-shrink-0">
          {!option.disabled && (
            <div className="text-gray-400 group-hover:text-gray-600 group-hover:translate-x-2 sm:group-hover:translate-x-3 transition-all duration-500">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          )}
          
          {option.disabled && (
            <div className="flex items-center gap-1.5 sm:gap-2 text-gray-500 text-xs sm:text-sm font-bold px-3 sm:px-4 lg:px-5 py-2 sm:py-2.5 lg:py-3 bg-gray-200/80 rounded-full border-2 border-gray-300">
              <span className="text-sm sm:text-base lg:text-lg animate-pulse">✨</span>
              <span className="hidden sm:inline">敬请期待</span>
              <span className="sm:hidden">期待</span>
            </div>
          )}
        </div>
      </div>

      {/* 发光描边效果 */}
      {!option.disabled && isHovered && (
        <div className={`absolute inset-0 rounded-2xl border-2 ${option.color.replace('from-', 'border-').replace(' to-', '').split(' ')[0].replace('border-', 'border-')} opacity-60 animate-pulse pointer-events-none`}></div>
      )}
      
      {/* 光晕背景 */}
      {!option.disabled && isHovered && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/10 via-white/20 to-white/10 animate-pulse pointer-events-none"></div>
      )}
    </button>
  );
};

