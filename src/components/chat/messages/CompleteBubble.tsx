/**
 * 完成气泡组件
 * 单一职责：展示 AI 完成时的成功提示
 * 特点：高亮呈现、渐变描边、明显阴影、成功图标、入场动效
 */
import React, { useState, useEffect } from 'react';
import { Trophy, Check } from 'lucide-react';
import { cn } from '@/utils/helpers';

interface CompleteBubbleProps {
  content: string;
  showConfetti?: boolean; // 是否显示彩屑动效
  className?: string;
}

export const CompleteBubble: React.FC<CompleteBubbleProps> = ({
  content,
  showConfetti = true,
  className,
}) => {
  const [isEntering, setIsEntering] = useState(true);
  const [showParticles, setShowParticles] = useState(showConfetti);
  
  // 入场动效
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsEntering(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);
  
  // 彩屑动效持续时间
  useEffect(() => {
    if (showParticles) {
      const timer = setTimeout(() => {
        setShowParticles(false);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [showParticles]);
  
  return (
    <div className={cn('flex gap-3 relative', className)}>
      {/* 彩屑效果 */}
      {showParticles && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="confetti-particle"
              style={{
                left: `${20 + i * 10}%`,
                animationDelay: `${i * 0.05}s`,
              }}
            />
          ))}
        </div>
      )}
      
      {/* 左侧成功图标 */}
      <div className="flex-shrink-0 w-11 h-11 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg border-2 border-white relative overflow-hidden">
        {/* 背景光效 */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent animate-pulse-subtle" />
        <Trophy className="w-5 h-5 text-white relative z-10" />
      </div>
      
      {/* 气泡主体 */}
      <div 
        className={cn(
          'flex-1 max-w-[75%] transform transition-all duration-300',
          isEntering && 'translate-y-2 opacity-0',
          !isEntering && 'translate-y-0 opacity-100'
        )}
      >
        <div 
          className={cn(
            'relative bg-white rounded-2xl rounded-tl-none px-5 py-4',
            'border-2 border-transparent shadow-xl',
            // 渐变描边效果
            'bg-clip-padding',
            'before:absolute before:inset-0 before:-z-10 before:rounded-2xl before:rounded-tl-none',
            'before:bg-gradient-to-r before:from-sky-400 before:via-blue-500 before:to-cyan-400',
            'before:p-[2px] before:content-[""] before:-m-[2px]'
          )}
        >
          {/* 内部光效装饰 */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-sky-200 to-transparent opacity-60" />
          
          {/* 主文案 */}
          <div className="flex items-start gap-2">
            <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
            <p className="text-base leading-relaxed text-gray-800 font-medium flex-1">
              {content}
            </p>
          </div>
        </div>
        
        {/* 成功标签 */}
        <div className="inline-flex items-center gap-1.5 mt-2 ml-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs text-emerald-600 font-semibold">完成</span>
        </div>
      </div>
    </div>
  );
};

