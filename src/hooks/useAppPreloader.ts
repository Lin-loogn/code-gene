/**
 * 应用预加载 Hook
 * 单一职责：在应用启动时预加载关键资源，优化页面切换性能
 */
import { useState, useEffect, useCallback } from 'react';

interface PreloadProgress {
  loaded: number;
  total: number;
  percentage: number;
  isComplete: boolean;
}

export const useAppPreloader = () => {
  const [progress, setProgress] = useState<PreloadProgress>({
    loaded: 0,
    total: 0,
    percentage: 0,
    isComplete: false,
  });

  // 预加载单个图片
  const preloadImage = useCallback((url: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
      img.src = url;
    });
  }, []);

  // 预加载关键资源
  const preloadCriticalResources = useCallback(async () => {
    console.log('开始预加载资源...');
    
    // 先设置初始状态
    setProgress({
      loaded: 0,
      total: 3,
      percentage: 0,
      isComplete: false,
    });

    // 简化测试，只加载几个关键资源
    const resources = [
      '/src/assets/images/vpet.png',
      '/src/assets/images/bg01.jpeg',
      '/src/assets/images/bg02.jpg',
    ];

    let loadedCount = 0;
    let successCount = 0;

    // 逐个加载，避免并发问题
    for (const url of resources) {
      try {
        console.log(`正在加载图片: ${url}`);
        await preloadImage(url);
        successCount++;
        console.log(`图片加载成功: ${url}`);
      } catch (error) {
        console.error(`Failed to preload image: ${url}`, error);
      }
      
      // 无论成功失败都更新进度
      loadedCount++;
      const percentage = Math.round((loadedCount / resources.length) * 100);
      console.log(`进度: ${loadedCount}/${resources.length} (${percentage}%)`);
      
      setProgress({
        loaded: loadedCount,
        total: resources.length,
        percentage,
        isComplete: loadedCount === resources.length,
      });
      
      // 添加小延迟，让用户看到进度
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    console.log(`预加载完成，成功加载 ${successCount}/${resources.length} 个资源`);
  }, [preloadImage]);

  // 组件挂载时开始预加载
  useEffect(() => {
    preloadCriticalResources();
  }, [preloadCriticalResources]);

  return {
    progress,
    isComplete: progress.isComplete,
    preloadCriticalResources,
  };
};
