/**
 * 吉祥物资源预加载 Hook
 * 单一职责：预加载吉祥物动画资源，优化页面切换性能
 */
import { useState, useEffect, useCallback } from 'react';
import { ALL_ANIMATIONS, IDLE_ANIMATION_KEYS } from '@/components/mascot/animations';

interface MascotPreloadProgress {
  loaded: number;
  total: number;
  percentage: number;
  isComplete: boolean;
}

export const useMascotPreloader = () => {
  const [progress, setProgress] = useState<MascotPreloadProgress>({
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

  // 预加载吉祥物动画资源
  const preloadMascotResources = useCallback(async () => {
    // 获取所有吉祥物图片资源
    const mascotImages = import.meta.glob('/src/assets/mascot/**/*.png', { eager: true, import: 'default' }) as Record<string, string>;
    
    // 优先加载常用动画
    const priorityAnimations = [
      ...IDLE_ANIMATION_KEYS.slice(0, 3), // 前3个待机动画
      'thinkHappy',
      'workWriteHappy',
      'stateSitHappy',
    ];

    // 收集需要预加载的图片URL
    const urlsToPreload: string[] = [];
    
    priorityAnimations.forEach(animKey => {
      const animation = ALL_ANIMATIONS[animKey];
      if (animation) {
        animation.frames.forEach(frame => {
          const normalizedPath = frame.path.replace(/\\/g, '/');
          const imageKey = Object.keys(mascotImages).find(key => {
            const normalizedKey = key.replace(/\\/g, '/');
            return normalizedKey.endsWith(normalizedPath) || 
                   normalizedKey.includes(`/${normalizedPath}`) ||
                   normalizedKey.includes(normalizedPath);
          });
          
          if (imageKey && !urlsToPreload.includes(mascotImages[imageKey])) {
            urlsToPreload.push(mascotImages[imageKey]);
          }
        });
      }
    });

    setProgress({
      loaded: 0,
      total: urlsToPreload.length,
      percentage: 0,
      isComplete: false,
    });

    // 并发预加载
    const concurrency = 8; // 增加并发数
    const results: Promise<void>[] = [];

    for (let i = 0; i < urlsToPreload.length; i += concurrency) {
      const batch = urlsToPreload.slice(i, i + concurrency);
      const batchPromises = batch.map(async (url) => {
        try {
          await preloadImage(url);
          setProgress(prev => {
            const newLoaded = prev.loaded + 1;
            const newPercentage = Math.round((newLoaded / prev.total) * 100);
            return {
              ...prev,
              loaded: newLoaded,
              percentage: newPercentage,
              isComplete: newLoaded === prev.total,
            };
          });
        } catch (error) {
          console.warn(`Failed to preload mascot image: ${url}`, error);
        }
      });
      results.push(...batchPromises);
    }

    await Promise.allSettled(results);
  }, [preloadImage]);

  // 组件挂载时开始预加载
  useEffect(() => {
    preloadMascotResources();
  }, [preloadMascotResources]);

  return {
    progress,
    isComplete: progress.isComplete,
    preloadMascotResources,
  };
};
