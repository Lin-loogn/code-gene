/**
 * 统一全局进度条组件
 * 单一职责：展示唯一的主进度条，不显示数字，用颜色和动效表达推进
 */
import React, { useEffect, useState } from 'react';

interface UnifiedProgressBarProps {
  progress: number; // 0-100
  stage: string; // 当前阶段文案
  isActive: boolean; // 是否正在进行
  status?: 'working' | 'complete' | 'error';
}

export const UnifiedProgressBar: React.FC<UnifiedProgressBarProps> = ({ 
  progress, 
  stage,
  isActive,
  status = 'working'
}) => {
  const [displayProgress, setDisplayProgress] = useState(progress);
  const [isCompleting, setIsCompleting] = useState(false);
  
  // 防止进度回退
  useEffect(() => {
    if (progress >= displayProgress || status === 'error' || status === 'complete') {
      setDisplayProgress(progress);
    }
  }, [progress]);
  
  // 完成动画
  useEffect(() => {
    if (status === 'complete' && progress >= 100) {
      setIsCompleting(true);
    }
  }, [status, progress]);
  
  const getBarColor = () => {
    if (status === 'error') return 'bg-gradient-to-r from-red-500 to-rose-600';
    if (status === 'complete') return 'bg-gradient-to-r from-green-500 to-emerald-600';
    return 'bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-400';
  };
  
  return (
    <div className={`transition-opacity duration-500 ${isCompleting ? 'opacity-0' : 'opacity-100'}`}>
      {/* 进度条容器 */}
      <div className="relative h-2 bg-blue-50 rounded-full overflow-hidden shadow-inner">
        {/* 进度填充 */}
        <div
          className={`h-full ${getBarColor()} transition-all duration-200 ease-out relative overflow-hidden`}
          style={{ width: `${Math.min(100, Math.max(0, displayProgress))}%` }}
        >
          {/* Shimmer斑马纹（仅活动时显示） */}
          {isActive && status === 'working' && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" 
                 style={{ 
                   backgroundSize: '200% 100%',
                   animation: 'shimmer 1.5s infinite'
                 }} 
            />
          )}
        </div>
      </div>
      
      {/* 阶段文案 */}
      <div className="mt-2 text-center">
        <p className="text-xs text-gray-600 font-medium">
          {status === 'complete' ? '完成啦！🎉' : status === 'error' ? '遇到问题，可重试' : stage}
        </p>
      </div>
      
      {/* 完成时的小彩屑效果 */}
      {isCompleting && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <span className="text-4xl animate-bounce">🏆</span>
        </div>
      )}
    </div>
  );
};

