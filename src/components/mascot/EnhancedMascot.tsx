import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Scene } from './types';
import { ALL_ANIMATIONS, IDLE_ANIMATION_KEYS } from './animations';

export interface Position {
  x: number;
  y: number;
}

// 使用 Vite 的 import.meta.glob 预加载所有动画图片
const mascotImages = import.meta.glob('../../assets/mascot/**/*.png', { eager: true, import: 'default' }) as Record<string, string>;

interface EnhancedMascotProps {
  scene: Scene;
  className?: string;
  initialPosition?: Position;
  onPositionChange?: (position: Position) => void;
}

// 动画配置已移至 animations 文件夹，从那里导入
const ANIMATIONS = ALL_ANIMATIONS;

// 场景对应的欢迎语（组件外部定义，避免重复创建）
const SCENE_MESSAGES: Record<Scene, string> = {
  home: '欢迎回来！准备开始今天的编程之旅吗？',
  select: '选一个游戏，我们一起玩！',
  config: '让我想想怎么配置最好...',
  development: '准备好了！告诉我你的创意吧~',
  play: '游戏时间到！加油！',
};

export const EnhancedMascot: React.FC<EnhancedMascotProps> = ({ 
  scene,
  className = '',
  initialPosition,
  onPositionChange,
}) => {
  // 安全的默认位置
  const safeInitialPosition = initialPosition || {
    x: 50,
    y: typeof window !== 'undefined' ? Math.max(50, window.innerHeight - 350) : 450
  };
  
  // ========== 状态管理 ==========
  const [message, setMessage] = useState('');
  const [currentFrame, setCurrentFrame] = useState(0);
  const [currentAnimationKey, setCurrentAnimationKey] = useState(IDLE_ANIMATION_KEYS[0] || 'idleYawningHappy');
  const [loadedImages, setLoadedImages] = useState<Record<string, Record<number, string>>>({});
  const [localPosition, setLocalPosition] = useState<Position>(safeInitialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [isLoadingAnimation, setIsLoadingAnimation] = useState(false);
  
  // ========== Refs ==========
  // 使用 ref 避免事件处理器中的闭包陷阱
  const isDraggingRef = useRef(false);
  const dragOffsetRef = useRef<Position>({ x: 0, y: 0 });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const autoChangeRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const loadedImagesRef = useRef<Record<string, Record<number, string>>>({});

  // 同步外部位置变化
  useEffect(() => {
    if (initialPosition) {
      setLocalPosition(initialPosition);
    }
  }, [initialPosition]);

  const currentAnimation = ANIMATIONS[currentAnimationKey];

  // ========== 动画加载 ==========
  const preloadAnimation = useCallback((animKey: string): Promise<void> => {
    return new Promise((resolve) => {
      const animation = ANIMATIONS[animKey];
      
      // 如果已经加载，直接返回
      if (!animation || loadedImagesRef.current[animKey]) {
        resolve();
        return;
      }

      const imagesMap: Record<number, string> = {};
      let loadedCount = 0;
      const totalFrames = animation.frames.length;
      
      animation.frames.forEach((frame, index) => {
        // 改进路径匹配：更精确的匹配逻辑
        const normalizedPath = frame.path.replace(/\\/g, '/');
        const imageKey = Object.keys(mascotImages).find(key => {
          const normalizedKey = key.replace(/\\/g, '/');
          // 确保路径完全匹配，避免部分匹配导致的错误
          return normalizedKey.endsWith(normalizedPath) || 
                 normalizedKey.includes(`/${normalizedPath}`) ||
                 normalizedKey.includes(normalizedPath);
        });
        
        if (imageKey) {
          imagesMap[index] = mascotImages[imageKey];
          loadedCount++;
        } else {
          console.warn(`[动画加载] 未找到: ${animKey} - ${frame.path}`);
        }
      });
      
      // 更新状态和 ref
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

  const changeAnimation = useCallback(async (animKey: string, msg?: string) => {
    // 如果动画未加载，先加载再切换
    if (!loadedImagesRef.current[animKey]) {
      setIsLoadingAnimation(true);
      await preloadAnimation(animKey);
      setIsLoadingAnimation(false);
    }
    
    setCurrentAnimationKey(animKey);
    setCurrentFrame(0);
    if (msg) setMessage(msg);
  }, [preloadAnimation]);

  // ========== 初始化 ==========
  useEffect(() => {
    setMessage(SCENE_MESSAGES[scene]);
    
    // 根据场景选择初始动画
    const sceneAnimations: Record<Scene, string> = {
      home: IDLE_ANIMATION_KEYS[Math.floor(Math.random() * IDLE_ANIMATION_KEYS.length)],
      select: IDLE_ANIMATION_KEYS[Math.floor(Math.random() * IDLE_ANIMATION_KEYS.length)],
      config: 'thinkHappy',
      development: 'workWriteHappy',
      play: IDLE_ANIMATION_KEYS[Math.floor(Math.random() * IDLE_ANIMATION_KEYS.length)],
    };
    
    const initialAnim = sceneAnimations[scene];
    
    // 优先加载初始动画和常用动画
    const priorityAnimations = [
      initialAnim,
      ...IDLE_ANIMATION_KEYS.slice(0, 5), // 前5个待机动画
      'thinkHappy',
      'workWriteHappy',
      'stateSitHappy',
    ];
    
    // 先加载优先动画，然后再加载其他动画
    (async () => {
      // 1. 立即加载初始动画
      await preloadAnimation(initialAnim);
      setCurrentAnimationKey(initialAnim);
      
      // 2. 后台加载优先动画（不阻塞）
      Promise.all(priorityAnimations.map(key => preloadAnimation(key))).then(() => {
        console.log('[动画系统] 优先动画加载完成');
        
        // 3. 最后加载其他动画（低优先级）
        const otherAnimations = Object.keys(ANIMATIONS).filter(
          key => !priorityAnimations.includes(key)
        );
        Promise.all(otherAnimations.map(key => preloadAnimation(key))).then(() => {
          console.log('[动画系统] 所有动画加载完成');
        });
      });
    })();
  }, [scene, preloadAnimation]);

  // ========== 自主行为 ==========
  useEffect(() => {
    const isIdleAnimation = IDLE_ANIMATION_KEYS.includes(currentAnimationKey);
    if (!isIdleAnimation) return;

    if (autoChangeRef.current) {
      clearTimeout(autoChangeRef.current);
    }

    // 每10-25秒随机切换一次待机动画
    const delay = 10000 + Math.random() * 15000;
    
    autoChangeRef.current = setTimeout(() => {
      const otherIdleAnims = IDLE_ANIMATION_KEYS.filter(anim => anim !== currentAnimationKey);
      const randomAnim = otherIdleAnims[Math.floor(Math.random() * otherIdleAnims.length)];
      changeAnimation(randomAnim);
    }, delay);

    return () => {
      if (autoChangeRef.current) {
        clearTimeout(autoChangeRef.current);
      }
    };
  }, [currentAnimationKey, changeAnimation]);

  // ========== 动画播放 ==========
  useEffect(() => {
    if (!currentAnimation) return;

    // 使用 ref 获取最新的加载状态
    const animImages = loadedImagesRef.current[currentAnimationKey] || loadedImages[currentAnimationKey];
    if (!animImages || Object.keys(animImages).length === 0) return;

    if (intervalRef.current) {
      clearTimeout(intervalRef.current);
    }

    const currentDelay = currentAnimation.frames[currentFrame]?.delay || 125;

    intervalRef.current = setTimeout(() => {
      setCurrentFrame((prev) => {
        const nextFrame = prev + 1;
        if (nextFrame >= currentAnimation.frames.length) {
          if (!currentAnimation.loop) {
            // ✅ 修复：切换到随机待机动画，而不是不存在的 'idle'
            setTimeout(() => {
              const randomIdleAnim = IDLE_ANIMATION_KEYS[Math.floor(Math.random() * IDLE_ANIMATION_KEYS.length)];
              changeAnimation(randomIdleAnim);
            }, 500);
            return prev;
          }
          return 0;
        }
        return nextFrame;
      });
    }, currentDelay);

    return () => {
      if (intervalRef.current) {
        clearTimeout(intervalRef.current);
      }
    };
  }, [currentAnimation, currentFrame, loadedImages, currentAnimationKey, changeAnimation]);

  // ========== 拖拽交互 ==========
  // 鼠标移动：更新位置
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDraggingRef.current) return;
    
    const newPosition = {
      x: e.clientX - dragOffsetRef.current.x,
      y: e.clientY - dragOffsetRef.current.y,
    };
    
    setHasMoved(true);
    setLocalPosition(newPosition);
    onPositionChange?.(newPosition);
  }, [onPositionChange]);

  // 鼠标松开：结束拖拽
  const handleMouseUp = useCallback(() => {
    if (!isDraggingRef.current) return;
    
    isDraggingRef.current = false;
    setIsDragging(false);
    
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleMouseUp);
  }, [handleMouseMove]);

  // 鼠标按下：开始拖拽
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    
    // 初始化位置和偏移量
    setLocalPosition({ x: rect.left, y: rect.top });
    dragOffsetRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    
    // 开始拖拽
    setHasMoved(false);
    isDraggingRef.current = true;
    setIsDragging(true);
    
    // 立即添加事件监听器
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  // ========== 点击交互 ==========
  const handleClick = () => {
    // 如果刚拖动过，不触发点击
    if (hasMoved) {
      setHasMoved(false);
      return;
    }
    
    // 随机选择待机动画和消息（确保有其他动画可选）
    const otherIdleAnims = IDLE_ANIMATION_KEYS.filter(anim => anim !== currentAnimationKey);
    const randomAnim = otherIdleAnims.length > 0 
      ? otherIdleAnims[Math.floor(Math.random() * otherIdleAnims.length)]
      : IDLE_ANIMATION_KEYS[Math.floor(Math.random() * IDLE_ANIMATION_KEYS.length)];
    
    const messages = [
      '嘿嘿~',
      '怎么啦？',
      '我在呢！',
      '要跟我玩吗？',
      '有什么事吗？',
      '嗯？',
      '陪我玩一会儿吧~',
    ];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    
    changeAnimation(randomAnim, randomMsg);
    
    // 2.5秒后恢复场景消息
    setTimeout(() => {
      setMessage(SCENE_MESSAGES[scene]);
    }, 2500);
  };

  // ========== 渲染 ==========
  const renderCurrentFrame = () => {
    if (!currentAnimation) {
      return (
        <div className="w-full h-full flex items-center justify-center">
          <div className="animate-pulse text-purple-400 text-sm">加载中...</div>
        </div>
      );
    }

    const animImages = loadedImagesRef.current[currentAnimationKey] || loadedImages[currentAnimationKey];
    const imageUrl = animImages?.[currentFrame];

    if (!imageUrl) {
      // 显示一个更友好的占位符，而不是黑框
      return (
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto mb-2"></div>
            <p className="text-xs text-gray-400">加载动画中...</p>
          </div>
        </div>
      );
    }

    return (
      <img 
        src={imageUrl} 
        alt={`${currentAnimation.displayName} ${currentFrame}`}
        className="w-full h-full object-contain"
        style={{ imageRendering: 'crisp-edges' }}
        loading="eager"
      />
    );
  };

  return (
    <div 
      ref={containerRef}
      className={`relative flex flex-col items-center ${className} ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      style={{
        position: 'fixed',
        left: `${localPosition.x}px`,
        top: `${localPosition.y}px`,
        zIndex: isDragging ? 10000 : 9999,
        transition: isDragging ? 'none' : 'left 0.3s, top 0.3s',
      }}
      onMouseDown={handleMouseDown}
    >
      {/* 对话框 - 使用绝对定位，不影响布局 */}
      {message && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full mb-4 bg-white rounded-2xl px-4 py-2 shadow-lg border-2 border-purple-300 max-w-xs text-center whitespace-pre-wrap z-10 pointer-events-none">
          {message}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-white"></div>
        </div>
      )}
      
      {/* 吉祥物动画 - 移除白色背景和边框 */}
      <div 
        className="w-64 h-64 hover:scale-105 transition-transform duration-200 select-none relative"
        onClick={handleClick}
      >
        {renderCurrentFrame()}
        
        {/* 加载遮罩 */}
        {isLoadingAnimation && (
          <div className="absolute inset-0 bg-white bg-opacity-50 flex items-center justify-center rounded-lg">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnhancedMascot;
