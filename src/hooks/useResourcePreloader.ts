/**
 * 资源预加载 Hook
 * 单一职责：预加载应用所需的所有图片资源
 */
import { useState, useEffect, useCallback } from 'react';

interface PreloadProgress {
  loaded: number;
  total: number;
  percentage: number;
  isComplete: boolean;
}

interface PreloadItem {
  url: string;
  loaded: boolean;
  error?: boolean;
}

export const useResourcePreloader = () => {
  const [progress, setProgress] = useState<PreloadProgress>({
    loaded: 0,
    total: 0,
    percentage: 0,
    isComplete: false,
  });

  const [preloadItems, setPreloadItems] = useState<PreloadItem[]>([]);

  // 预加载单个图片
  const preloadImage = useCallback((url: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
      img.src = url;
    });
  }, []);

  // 预加载所有资源
  const preloadAllResources = useCallback(async () => {
    // 获取所有吉祥物图片资源
    const mascotImages = import.meta.glob('../../assets/mascot/**/*.png', { eager: true, import: 'default' }) as Record<string, string>;
    
    // 获取其他静态资源
    const otherImages = [
      '/src/assets/images/vpet.png',
      '/src/assets/images/bg01.jpeg',
      '/src/assets/images/bg02.jpg',
      '/src/assets/images/bg03.jpg',
      '/src/assets/images/bg04.jpeg',
    ];

    // 只预加载关键资源，避免一次性加载过多
    const criticalResources = [
      ...Object.values(mascotImages).slice(0, 20), // 只预加载前20个吉祥物图片
      ...otherImages,
    ];

    // 初始化预加载项目
    const items: PreloadItem[] = criticalResources.map(url => ({
      url,
      loaded: false,
      error: false,
    }));

    setPreloadItems(items);
    setProgress({
      loaded: 0,
      total: items.length,
      percentage: 0,
      isComplete: false,
    });

    // 并发预加载（限制并发数量避免浏览器卡顿）
    const concurrency = 5;
    const results: Promise<void>[] = [];

    for (let i = 0; i < items.length; i += concurrency) {
      const batch = items.slice(i, i + concurrency);
      const batchPromises = batch.map(async (item, index) => {
        try {
          await preloadImage(item.url);
          setPreloadItems(prev => 
            prev.map((p, idx) => 
              idx === i + index ? { ...p, loaded: true } : p
            )
          );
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
          console.warn(`Failed to preload image: ${item.url}`, error);
          setPreloadItems(prev => 
            prev.map((p, idx) => 
              idx === i + index ? { ...p, loaded: false, error: true } : p
            )
          );
        }
      });
      results.push(...batchPromises);
    }

    await Promise.allSettled(results);
  }, [preloadImage]);

  // 组件挂载时开始预加载
  useEffect(() => {
    preloadAllResources();
  }, [preloadAllResources]);

  return {
    progress,
    preloadItems,
    isComplete: progress.isComplete,
    preloadAllResources,
  };
};
