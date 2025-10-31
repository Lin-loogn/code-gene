/**
 * 增强版吉祥物组件
 * 单一职责：组合各个子组件，提供完整的吉祥物功能
 */
import React, { useEffect, useRef } from 'react';
import type { Scene } from './types';
import { IDLE_ANIMATION_KEYS } from './animations';
import { useMascotAnimationStore } from '@/store/useMascotAnimationStore';
import { MascotDialogue } from './MascotDialogue';
import { MascotAnimationRenderer } from './MascotAnimationRenderer';
import {
  useMascotAnimationLoader,
  useMascotInteraction,
  useMascotDialogue,
  useMascotAnimation,
  type Position,
} from './hooks';

interface EnhancedMascotProps {
  scene: Scene;
  className?: string;
  initialPosition?: Position;
  onPositionChange?: (position: Position) => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

export const EnhancedMascot: React.FC<EnhancedMascotProps> = ({ 
  scene,
  className = '',
  initialPosition,
  onPositionChange,
  onDragStart,
  onDragEnd,
}) => {
  // ========== 全局状态管理 ==========
  const isInitializedRef = useRef<boolean>(false);
  const {
    recordActivity,
    startSleepDetection,
    stopSleepDetection,
  } = useMascotAnimationStore();

  // ========== 动画加载Hook ==========
  const {
    loadedImages,
    loadedImagesRef,
    isLoadingAnimation,
    preloadAnimation,
    changeAnimation,
    initializeAnimations,
  } = useMascotAnimationLoader();

  // ========== 对话管理Hook ==========
  const {
    message,
    speakOnceForState,
    setInitialMessage,
    initializeDialogue,
    cleanup: cleanupDialogue,
  } = useMascotDialogue({ scene });

  // ========== 动画播放Hook ==========
  const {
    currentFrame,
    currentAnimationKey,
    currentAnimation,
    initializeAnimation,
    cleanup: cleanupAnimation,
  } = useMascotAnimation({ scene, changeAnimation, loadedImagesRef });

  // ========== 交互处理Hook ==========
  const {
    localPosition,
    setLocalPosition,
    isDragging,
    containerRef,
    handleMouseDown,
    handleClick,
    cleanup: cleanupInteraction,
  } = useMascotInteraction({
    scene,
    initialPosition,
    onPositionChange,
    onDragStart,
    onDragEnd,
    speakOnceForState,
  });

  // ========== 初始化和生命周期 ==========
  
  // 同步外部位置变化
  useEffect(() => {
    if (initialPosition) {
      setLocalPosition(initialPosition);
    }
  }, [initialPosition, setLocalPosition]);

  // 启动睡眠检测
  useEffect(() => {
    startSleepDetection();
    return () => {
      stopSleepDetection();
    };
  }, [startSleepDetection, stopSleepDetection]);

  // 监听全局用户活动
  useEffect(() => {
    const handleActivity = () => {
      recordActivity();
    };
    
    window.addEventListener('mousedown', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('click', handleActivity);
    
    return () => {
      window.removeEventListener('mousedown', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('click', handleActivity);
    };
  }, [recordActivity]);

  // 主初始化逻辑（只在首次挂载时执行）
  useEffect(() => {
    // 如果已经初始化过，跳过
    if (isInitializedRef.current) {
      console.log('[EnhancedMascot] 已初始化，跳过重复初始化');
      return;
    }
    
    const initialize = async () => {
      console.log('[EnhancedMascot] 开始初始化');
      
      // 设置初始欢迎语
      setInitialMessage();
      
      // 根据场景选择初始动画
      const sceneAnimations: Record<Scene, string> = {
        home: IDLE_ANIMATION_KEYS[Math.floor(Math.random() * IDLE_ANIMATION_KEYS.length)],
        select: IDLE_ANIMATION_KEYS[Math.floor(Math.random() * IDLE_ANIMATION_KEYS.length)],
        config: IDLE_ANIMATION_KEYS[Math.floor(Math.random() * IDLE_ANIMATION_KEYS.length)],
        development: 'workWriteHappy',
        play: IDLE_ANIMATION_KEYS[Math.floor(Math.random() * IDLE_ANIMATION_KEYS.length)],
      };
      
      const initialAnim = sceneAnimations[scene];
      
      // 优先加载初始动画和常用动画
      const priorityAnimations = [
        initialAnim,
        ...IDLE_ANIMATION_KEYS.slice(0, 5),
        'thinkHappy',
        'workWriteHappy',
        'stateSitHappy',
        'raiseDynamicHappy',
        'raiseStaticHappy',
        'startupHappy1',
        'startupHappy2',
      ];
      
      // 初始化动画资源
      initializeAnimations();

      // 加载初始动画
      await preloadAnimation(initialAnim);
      
      // 初始化各个系统
      initializeAnimation(initialAnim);
      initializeDialogue();
      
      // 标记已初始化
      isInitializedRef.current = true;
      
      // 后台加载其他动画（不影响当前播放）
      Promise.all(priorityAnimations.map(key => preloadAnimation(key))).then(() => {
        console.log('[动画系统] 优先动画加载完成');
        
        // 继续加载其他动画
        const otherAnimations = Object.keys(loadedImagesRef.current).filter(
          key => !priorityAnimations.includes(key)
        );
        Promise.all(otherAnimations.map(key => preloadAnimation(key))).then(() => {
          console.log('[动画系统] 所有动画加载完成');
        });
      });
    };

    initialize();
    
    // 清理函数
    return () => {
      cleanupDialogue();
      cleanupAnimation();
      cleanupInteraction();
    };
  }, [scene, setInitialMessage, initializeAnimations, preloadAnimation, initializeAnimation, initializeDialogue, cleanupDialogue, cleanupAnimation, cleanupInteraction, loadedImagesRef]); // eslint-disable-line react-hooks/exhaustive-deps

  // ========== 渲染 ==========
  return (
    <div 
      ref={containerRef}
      className={`relative flex flex-col items-center ${className} ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      style={{
        position: 'fixed',
        left: `${localPosition.x}px`,
        top: `${localPosition.y}px`,
        zIndex: isDragging ? 10000 : 9999,
        transition: isDragging ? 'none' : 'left 0.5s ease-in-out, top 0.5s ease-in-out',
      }}
      onMouseDown={handleMouseDown}
    >
      {/* 对话气泡 */}
      <MascotDialogue message={message} />
      
      {/* 吉祥物动画 */}
      <MascotAnimationRenderer
        currentAnimation={currentAnimation}
        currentAnimationKey={currentAnimationKey}
        currentFrame={currentFrame}
        loadedImages={loadedImages}
        isLoadingAnimation={isLoadingAnimation}
        onClick={handleClick}
      />
    </div>
  );
};

export default EnhancedMascot;
export type { Position };
