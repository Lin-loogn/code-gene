/**
 * 错误气泡组件
 * 单一职责：展示 AI 生成过程中的错误信息
 * 特点：红色描边、浅红背景、包含重试按钮
 */
import React from 'react';
import { AlertCircle, RotateCw } from 'lucide-react';
import { cn } from '@/utils/helpers';

interface ErrorBubbleProps {
  content: string;
  code?: number;
  onRetry?: () => void;
  className?: string;
}

export const ErrorBubble: React.FC<ErrorBubbleProps> = ({
  content,
  code,
  onRetry,
  className,
}) => {
  return (
    <div className={cn('flex gap-3 animate-fade-in', className)}>
      {/* 左侧错误图标 */}
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-100 flex items-center justify-center border-2 border-red-300">
        <AlertCircle className="w-5 h-5 text-red-500" />
      </div>
      
      {/* 气泡主体 */}
      <div className="flex-1 max-w-[72%]">
        <div 
          className={cn(
            'relative bg-red-50 border-2 border-red-300 rounded-2xl rounded-tl-none px-4 py-3.5',
            'shadow-md'
          )}
        >
          {/* 主文案 */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <p className="text-sm leading-relaxed text-red-800 font-medium">
                {content}
              </p>
              {code && (
                <p className="text-xs text-red-600/70 mt-1">
                  错误代码: {code}
                </p>
              )}
            </div>
            
            {/* 重试按钮 */}
            {onRetry && (
              <button
                onClick={onRetry}
                className={cn(
                  'flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5',
                  'text-xs font-semibold text-red-700 bg-white',
                  'border border-red-300 rounded-lg',
                  'hover:bg-red-50 hover:border-red-400',
                  'active:scale-95',
                  'transition-all duration-150'
                )}
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>重试</span>
              </button>
            )}
          </div>
        </div>
        
        {/* 错误标签 */}
        <div className="inline-flex items-center gap-1.5 mt-2 ml-2">
          <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
          <span className="text-xs text-red-600 font-semibold">出错了</span>
        </div>
      </div>
    </div>
  );
};

