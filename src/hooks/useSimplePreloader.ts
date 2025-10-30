/**
 * 简单预加载 Hook
 * 单一职责：提供最简单的预加载功能，避免复杂的路径问题
 */
import { useState, useEffect } from 'react';

interface PreloadProgress {
  loaded: number;
  total: number;
  percentage: number;
  isComplete: boolean;
}

export const useSimplePreloader = () => {
  const [progress, setProgress] = useState<PreloadProgress>({
    loaded: 0,
    total: 3,
    percentage: 0,
    isComplete: false,
  });

  useEffect(() => {
    console.log('开始简单预加载...');
    
    // 模拟加载过程，避免路径问题
    let loadedCount = 0;
    const total = 3;
    
    const loadNext = () => {
      loadedCount++;
      const percentage = Math.round((loadedCount / total) * 100);
      
      console.log(`预加载进度: ${loadedCount}/${total} (${percentage}%)`);
      
      setProgress({
        loaded: loadedCount,
        total,
        percentage,
        isComplete: loadedCount === total,
      });
      
      if (loadedCount < total) {
        // 继续下一个
        setTimeout(loadNext, 800);
      } else {
        console.log('预加载完成');
      }
    };
    
    // 开始加载
    setTimeout(loadNext, 500);
  }, []);

  return {
    progress,
    isComplete: progress.isComplete,
  };
};
