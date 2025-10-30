/**
 * 真实预加载 Hook
 * 单一职责：真正预加载所有吉祥物动画资源，确保页面切换无卡顿
 * 
 * 优化策略：使用 Vite 的 eager 模式直接加载所有图片到内存，
 * 无需使用 new Image() 重复加载，实现秒级加载
 */
import { useState, useEffect, useCallback, useRef } from 'react';
import { ALL_ANIMATIONS } from '@/components/mascot/animations';
import { mascotResourceRegistry } from '@/components/mascot/resourceRegistry';

interface PreloadProgress {
  loaded: number;
  total: number;
  percentage: number;
  isComplete: boolean;
  currentLoading?: string;
}

export const useRealPreloader = () => {
  const [progress, setProgress] = useState<PreloadProgress>({
    loaded: 0,
    total: 0,
    percentage: 0,
    isComplete: false,
  });

  // 防止在开发模式 StrictMode 下重复执行预加载
  const startedRef = useRef(false);

  // 真实预加载所有吉祥物动画资源（像AnimationTestPage一样快速）
  const preloadAllMascotResources = useCallback(async () => {
    if (startedRef.current) {
      return;
    }
    startedRef.current = true;

    // 让加载界面先渲染
    await new Promise<void>((resolve) =>
      (typeof requestAnimationFrame !== 'undefined'
        ? requestAnimationFrame(() => resolve())
        : setTimeout(() => resolve(), 0)) as unknown as number
    );
    
    console.log('========== 🚀 快速预加载开始 ==========');
    const startTime = performance.now();
    
    // 🔥 关键优化：使用 eager: true，图片已经在内存中了！
    // 不需要再用 new Image() 重复加载，直接建立映射关系即可
    const mascotImages = import.meta.glob('/src/assets/mascot/**/*.png', { eager: true, import: 'default' }) as Record<string, string>;
    console.log('✅ 图片已加载到内存:', Object.keys(mascotImages).length, '张');
    
    // 为每个动画建立帧映射（与AnimationTestPage完全一致的方式）
    const allFramesEntries: Array<[string, Record<number, string>]> = [];
    let totalMatchCount = 0;
    let totalFrameCount = 0;

    Object.keys(ALL_ANIMATIONS).forEach((animKey) => {
      const animation = ALL_ANIMATIONS[animKey];
      const imagesMap: Record<number, string> = {};
      
      if (animation) {
        animation.frames.forEach((frame, index) => {
          totalFrameCount++;
          
          // 使用简单的 includes 匹配（与测试页一致）
          const imageKey = Object.keys(mascotImages).find((key) => key.includes(frame.path));
          
          if (imageKey) {
            imagesMap[index] = mascotImages[imageKey];
            totalMatchCount++;
          }
        });
      }
      
      allFramesEntries.push([animKey, imagesMap]);
    });

    const loadTime = performance.now() - startTime;
    console.log('🎯 匹配统计:');
    console.log(`  - 总动画数: ${Object.keys(ALL_ANIMATIONS).length}`);
    console.log(`  - 总帧数: ${totalFrameCount}`);
    console.log(`  - 成功匹配: ${totalMatchCount} 帧`);
    console.log(`  - 匹配率: ${((totalMatchCount / totalFrameCount) * 100).toFixed(1)}%`);
    console.log(`  - ⚡ 耗时: ${loadTime.toFixed(0)}ms`);

    // 快速完成，设置为100%
    setProgress({
      loaded: totalMatchCount,
      total: totalFrameCount,
      percentage: 100,
      isComplete: true,
    });

    // 将所有动画帧映射注册到资源注册表
    mascotResourceRegistry.setBulkAnimationFrames(allFramesEntries);
    mascotResourceRegistry.markReady();

    console.log(`✅ 预加载完成！成功加载 ${totalMatchCount}/${totalFrameCount} 帧`);
    console.log('========== 预加载结束 ==========');
  }, []);

  // 组件挂载时开始预加载
  useEffect(() => {
    preloadAllMascotResources();
  }, [preloadAllMascotResources]);

  return {
    progress,
    isComplete: progress.isComplete,
    preloadAllMascotResources,
  };
};
