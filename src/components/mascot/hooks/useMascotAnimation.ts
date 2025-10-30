/**
 * 吉祥物动画播放Hook
 * 单一职责：管理动画帧的播放逻辑
 */
import { useState, useRef, useEffect, useCallback } from 'react';
import { useMascotAnimationStore } from '@/store/useMascotAnimationStore';
import { ALL_ANIMATIONS, IDLE_ANIMATION_KEYS } from '../animations';
import type { Scene } from '../types';

interface UseMascotAnimationProps {
  scene: Scene;
  changeAnimation: (
    animKey: string,
    setCurrentAnimationKey: (key: string) => void,
    setCurrentFrame: (frame: number) => void,
    setGlobalCurrentAnimation: (key: string) => void,
    setMessage?: (msg: string) => void,
    msg?: string,
    onComplete?: () => void
  ) => Promise<void>;
  loadedImagesRef: React.MutableRefObject<Record<string, Record<number, string>>>;
}

export const useMascotAnimation = ({ scene, changeAnimation, loadedImagesRef }: UseMascotAnimationProps) => {
  const {
    currentState: animationState,
    getCurrentConfig,
    setState: setAnimationState,
    isPlayingTransition,
    setIsPlayingTransition,
    setCurrentAnimation: setGlobalCurrentAnimation,
  } = useMascotAnimationStore();

  const [currentFrame, setCurrentFrame] = useState(0);
  const [currentAnimationKey, setCurrentAnimationKey] = useState(IDLE_ANIMATION_KEYS[0] || 'idleYawningHappy');

  // Refs
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const previousStateRef = useRef<string>('');
  const isInitializedRef = useRef<boolean>(false);
  const defaultStateTimerRef = useRef<NodeJS.Timeout | null>(null);
  const transitionCompleteCallbackRef = useRef<(() => void) | null>(null);

  const currentAnimation = ALL_ANIMATIONS[currentAnimationKey];

  // 处理主动画播放
  const handleMainAnimation = useCallback((config: any) => {
    const { playMode, mainAnimation, loopAnimations, loopDuration, state } = config;
    
    console.log(`[主动画] 开始处理状态: ${state}`, config);
    
    // 选择要播放的动画
    let animToPlay = mainAnimation;
    if (!animToPlay && loopAnimations && loopAnimations.length > 0) {
      animToPlay = loopAnimations[Math.floor(Math.random() * loopAnimations.length)];
    }
    
    console.log(`[主动画] 选择的动画: ${animToPlay}`);
    
    if (!animToPlay) {
      console.warn('[主动画] 没有可播放的动画', config);
      return;
    }
    
    // 默认状态特殊处理：播放10秒循环动画后切换到待机动画
    if (state === 'default' && playMode === 'loop') {
      console.log('[默认状态] 播放循环动画:', animToPlay);
      changeAnimation(animToPlay, setCurrentAnimationKey, setCurrentFrame, setGlobalCurrentAnimation);
      defaultStateTimerRef.current = setTimeout(() => {
        const store = useMascotAnimationStore.getState();
        const idleAnim = store.getRandomIdleAnimation();
        console.log('[默认状态] 10秒后切换到待机动画:', idleAnim);
        // 播放待机动画，但不改变状态（仍然是default）
        changeAnimation(idleAnim, setCurrentAnimationKey, setCurrentFrame, setGlobalCurrentAnimation);
      }, loopDuration || 10000);
      return;
    }
    
    // 其他状态正常播放
    console.log(`[${state}状态] 播放动画:`, animToPlay, { loop: playMode === 'loop' });
    changeAnimation(animToPlay, setCurrentAnimationKey, setCurrentFrame, setGlobalCurrentAnimation);
  }, [changeAnimation, setGlobalCurrentAnimation]);

  // 核心：状态驱动的动画播放
  useEffect(() => {
    if (!isInitializedRef.current) {
      console.log('[状态驱动] 未初始化，跳过');
      return;
    }
    
    const config = getCurrentConfig();
    const stateChanged = previousStateRef.current !== animationState;
    
    console.log('[状态驱动] 检查状态变化', { 
      previous: previousStateRef.current, 
      current: animationState, 
      changed: stateChanged 
    });
    
    if (!stateChanged) return;
    
    console.log(`[状态切换] ${previousStateRef.current} -> ${animationState}`, config);
    previousStateRef.current = animationState;
    
    // 清除所有定时器
    if (defaultStateTimerRef.current) {
      clearTimeout(defaultStateTimerRef.current);
      defaultStateTimerRef.current = null;
    }
    
    // 处理过渡动画
    if (config.transitionAnimation) {
      setIsPlayingTransition(true);
      changeAnimation(
        config.transitionAnimation, 
        setCurrentAnimationKey, 
        setCurrentFrame, 
        setGlobalCurrentAnimation,
        undefined,
        undefined,
        () => {
          // 过渡动画播放完，播放主动画
          setIsPlayingTransition(false);
          handleMainAnimation(config);
        }
      );
      return;
    }
    
    // 直接播放主动画
    handleMainAnimation(config);
  }, [animationState, getCurrentConfig, changeAnimation, setIsPlayingTransition, handleMainAnimation, setGlobalCurrentAnimation]);

  // 动画帧播放
  useEffect(() => {
    const animKey = currentAnimationKey;
    const animation = ALL_ANIMATIONS[animKey];
    
    if (!animation) {
      console.warn('[帧播放] 动画不存在:', animKey);
      return;
    }

    const animImages = loadedImagesRef.current[animKey];
    if (!animImages || Object.keys(animImages).length === 0) {
      console.warn('[帧播放] 动画图片未加载:', animKey);
      return;
    }

    if (intervalRef.current) {
      clearTimeout(intervalRef.current);
    }

    const currentDelay = animation.frames[currentFrame]?.delay || 125;
    
    console.log(`[帧播放] 动画: ${animKey}, 当前帧: ${currentFrame}/${animation.frames.length - 1}, 循环: ${animation.loop}, 延迟: ${currentDelay}ms`);

    intervalRef.current = setTimeout(() => {
      setCurrentFrame((prev) => {
        const nextFrame = prev + 1;
        
        // 动画播放到最后一帧
        if (nextFrame >= animation.frames.length) {
          // 如果是过渡动画，触发完成回调
          if (transitionCompleteCallbackRef.current) {
            const callback = transitionCompleteCallbackRef.current;
            transitionCompleteCallbackRef.current = null;
            setTimeout(callback, 50);
          }
          
          // 非循环动画
          if (!animation.loop) {
            const config = getCurrentConfig();
            
            // 默认状态下播放的待机动画播放完，重新播放循环动画
            if (config.state === 'default' && !isPlayingTransition) {
              console.log('[动画完成] 待机动画播放完，重新播放循环动画');
              setTimeout(() => {
                // 需要在回调中获取最新的函数
                const store = useMascotAnimationStore.getState();
                const loopAnim = store.getRandomLoopAnimation();
                const idleAnimFunc = store.getRandomIdleAnimation;
                
                if (loopAnim) {
                  changeAnimation(loopAnim, setCurrentAnimationKey, setCurrentFrame, setGlobalCurrentAnimation);
                  // 设置10秒后再次播放待机动画
                  defaultStateTimerRef.current = setTimeout(() => {
                    const idleAnim = idleAnimFunc();
                    console.log('[默认状态] 10秒后切换到待机动画:', idleAnim);
                    changeAnimation(idleAnim, setCurrentAnimationKey, setCurrentFrame, setGlobalCurrentAnimation);
                  }, 10000);
                }
              }, 300);
              return prev;
            }
            
            // 单击状态播放完，立刻回到默认状态
            if (config.state === 'click' && !isPlayingTransition) {
              console.log('[动画完成] 单击动画播放完，立即回到默认状态');
              setTimeout(() => setAnimationState('default'), 0);
              return prev;
            }
            
            // 其他状态：检查是否需要状态切换
            if (config.playMode === 'once' && config.nextState && !isPlayingTransition) {
              console.log(`[动画完成] 切换到下一状态: ${config.nextState}`);
              setTimeout(() => setAnimationState(config.nextState!), 300);
            }
            
            return prev; // 停在最后一帧
          }
          
          // 循环动画，回到第一帧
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
  }, [currentFrame, currentAnimationKey, getCurrentConfig, isPlayingTransition, setAnimationState, changeAnimation, setGlobalCurrentAnimation]);

  /**
   * 初始化动画系统
   */
  const initializeAnimation = useCallback((initialAnimKey: string) => {
    setCurrentAnimationKey(initialAnimKey);
    isInitializedRef.current = true;
    previousStateRef.current = 'default'; // 初始化时总是从default状态开始
  }, []);

  /**
   * 清理函数
   */
  const cleanup = useCallback(() => {
    if (defaultStateTimerRef.current) {
      clearTimeout(defaultStateTimerRef.current);
    }
    if (intervalRef.current) {
      clearTimeout(intervalRef.current);
    }
  }, []);

  return {
    currentFrame,
    currentAnimationKey,
    currentAnimation,
    setCurrentFrame,
    setCurrentAnimationKey,
    initializeAnimation,
    cleanup,
  };
};
