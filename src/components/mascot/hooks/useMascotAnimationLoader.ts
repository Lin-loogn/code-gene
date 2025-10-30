/**
 * 吉祥物动画加载Hook
 * 单一职责：处理动画资源的加载逻辑
 */
import { useState, useRef, useCallback } from 'react';
import { ALL_ANIMATIONS } from '../animations';
import { mascotResourceRegistry } from '../resourceRegistry';

// 使用 Vite 的 import.meta.glob 预加载所有动画图片
const mascotImages = import.meta.glob('/src/assets/mascot/**/*.png', { eager: true, import: 'default' }) as Record<string, string>;

export const useMascotAnimationLoader = () => {
  const [loadedImages, setLoadedImages] = useState<Record<string, Record<number, string>>>({});
  const [isLoadingAnimation, setIsLoadingAnimation] = useState(false);
  const loadedImagesRef = useRef<Record<string, Record<number, string>>>({});

  /**
   * 预加载指定动画
   */
  const preloadAnimation = useCallback((animKey: string): Promise<void> => {
    return new Promise((resolve) => {
      const animation = ALL_ANIMATIONS[animKey];
      
      if (!animation || loadedImagesRef.current[animKey]) {
        resolve();
        return;
      }

      const registryFrames = mascotResourceRegistry.getAnimationFrames(animKey);
      if (registryFrames && Object.keys(registryFrames).length > 0) {
        const newLoadedImages = {
          ...loadedImagesRef.current,
          [animKey]: registryFrames,
        };
        loadedImagesRef.current = newLoadedImages;
        setLoadedImages(newLoadedImages);
        resolve();
        return;
      }

      const imagesMap: Record<number, string> = {};
      let loadedCount = 0;
      const totalFrames = animation.frames.length;
      
      animation.frames.forEach((frame, index) => {
        const imageKey = Object.keys(mascotImages).find(key => key.includes(frame.path));
        
        if (imageKey) {
          imagesMap[index] = mascotImages[imageKey];
          loadedCount++;
        } else {
          console.warn(`[动画加载] 未找到: ${animKey} - ${frame.path}`);
        }
      });
      
      const newLoadedImages = {
        ...loadedImagesRef.current,
        [animKey]: imagesMap
      };
      
      loadedImagesRef.current = newLoadedImages;
      setLoadedImages(newLoadedImages);
      
      console.log(`[动画加载] ${animKey}: ${loadedCount}/${totalFrames} 帧`);
      resolve();
    });
  }, []);

  /**
   * 切换动画
   */
  const changeAnimation = useCallback(async (
    animKey: string, 
    setCurrentAnimationKey: (key: string) => void,
    setCurrentFrame: (frame: number) => void,
    setGlobalCurrentAnimation: (key: string) => void,
    setMessage?: (msg: string) => void,
    msg?: string,
    onComplete?: () => void
  ) => {
    console.log(`[changeAnimation] 🎬 开始: ${animKey}`);
    
    try {
      if (!ALL_ANIMATIONS[animKey]) {
        console.warn(`[动画切换] ❌ 动画不存在: ${animKey}`);
        return;
      }

      // 如果动画未加载，先加载
      if (!loadedImagesRef.current[animKey]) {
        console.log(`[changeAnimation] ⏳ 加载中: ${animKey}`);
        const hasRegistry = !!mascotResourceRegistry.getAnimationFrames(animKey);
        if (!hasRegistry) setIsLoadingAnimation(true);
        await preloadAnimation(animKey);
        if (!hasRegistry) setIsLoadingAnimation(false);
        console.log(`[changeAnimation] ✅ 加载完成: ${animKey}`);
      } else {
        console.log(`[changeAnimation] ✅ 已加载: ${animKey}`);
      }
      
      console.log(`[动画切换] -> ${animKey}`);
      
      setCurrentAnimationKey(animKey);
      setCurrentFrame(0);
      setGlobalCurrentAnimation(animKey);
      if (msg !== undefined && setMessage) setMessage(msg);
      
      // 执行完成回调
      if (onComplete) {
        setTimeout(onComplete, 50);
      }
      
      console.log(`[changeAnimation] ✨ 完成: ${animKey}`);
    } catch (error) {
      console.error(`[changeAnimation] ❌ 错误:`, error);
    }
  }, [preloadAnimation]);

  /**
   * 初始化动画资源
   */
  const initializeAnimations = useCallback(() => {
    // 先注入已准备好的注册表
    if (mascotResourceRegistry.isReady()) {
      const all = mascotResourceRegistry.getAll();
      loadedImagesRef.current = all;
      setLoadedImages(all);
    }
  }, []);

  return {
    loadedImages,
    loadedImagesRef,
    isLoadingAnimation,
    preloadAnimation,
    changeAnimation,
    initializeAnimations,
  };
};
