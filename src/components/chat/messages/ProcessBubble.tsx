/**
 * 进行中气泡组件
 * 单一职责：展示 AI 生成过程中的状态（thinking/generating/message等）
 * 特点：淡化存在感、只展示最新一步文案
 */
import React from 'react';
import { Settings } from 'lucide-react';
import { cn } from '@/utils/helpers';

interface ProcessBubbleProps {
  content: string;
  progress?: number; // 保留以兼容旧代码，但不使用
  isActive?: boolean; // 是否正在活动（有新事件进来）
  className?: string;
}

export const ProcessBubble: React.FC<ProcessBubbleProps> = ({
  content,
  isActive = true,
  className,
}) => {
  
  return (
    <div className={cn('flex gap-3 animate-fade-in', className)}>
      {/* 左侧小图标 */}
      <div className="flex-shrink-0 w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
        <Settings 
          className={cn(
            'w-4 h-4 text-slate-400',
            isActive && 'animate-spin-slow'
          )} 
        />
      </div>
      
      {/* 气泡主体 */}
      <div className="flex-1 max-w-[70%]">
        <div 
          className="relative bg-slate-50/80 border border-[#E6EDFF] rounded-2xl rounded-tl-none px-4 py-3"
        >
          {/* 主文案 */}
          <p className="text-sm leading-relaxed text-gray-500 font-medium line-clamp-2">
            {content}
          </p>
        </div>
        
        {/* 可选的状态徽标 */}
        {isActive && (
          <div className="inline-flex items-center gap-1.5 mt-2 ml-2">
            <div className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            <span className="text-xs text-sky-600/70 font-medium">制作中</span>
          </div>
        )}
      </div>
    </div>
  );
};

// 折叠版本（当complete时收起为薄条）
export const ProcessBubbleCollapsed: React.FC = () => {
  return (
    <div className="flex gap-3 opacity-50 animate-fade-out">
      <div className="flex-shrink-0 w-9 h-9" />
      <div className="flex-1 max-w-[70%]">
        <div className="bg-slate-50/50 border border-slate-200/50 rounded-full px-4 py-1.5">
          <p className="text-xs text-gray-400 font-medium">制作中…</p>
        </div>
      </div>
    </div>
  );
};

