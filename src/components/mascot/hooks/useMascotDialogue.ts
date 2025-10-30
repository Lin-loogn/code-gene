/**
 * 吉祥物对话管理Hook
 * 单一职责：管理吉祥物的对话显示逻辑
 */
import { useState, useRef, useCallback, useEffect } from 'react';
import { useMascotAnimationStore } from '@/store/useMascotAnimationStore';
import { getRandomDialogue, getInitialSceneDialogue } from '@/utils/mascotDialogues';
import type { Scene } from '../types';

interface UseMascotDialogueProps {
  scene: Scene;
}

export const useMascotDialogue = ({ scene }: UseMascotDialogueProps) => {
  const { currentState: animationState, getCurrentConfig } = useMascotAnimationStore();
  
  const [message, setMessage] = useState('');
  
  // Refs for timers
  const messageIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const messageHideTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const messageDelayTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastExternalSpokenStateRef = useRef<string | null>(null);
  const previousStateRef = useRef<string>('');
  const isInitializedRef = useRef<boolean>(false);

  /**
   * 显示某状态的一条消息（3秒后隐藏）
   */
  const speakOnceForState = useCallback((stateKey: string) => {
    const text = getRandomDialogue(stateKey as any, { scene });
    setMessage(text);
    if (messageHideTimeoutRef.current) clearTimeout(messageHideTimeoutRef.current);
    messageHideTimeoutRef.current = setTimeout(() => setMessage(''), 3000);
    console.log(`[状态对话] ${stateKey} 状态说话: ${text}`);
  }, [scene]);

  /**
   * 设置初始欢迎语
   */
  const setInitialMessage = useCallback(() => {
    const initial = getInitialSceneDialogue(scene as any);
    setMessage(initial);
    if (messageHideTimeoutRef.current) clearTimeout(messageHideTimeoutRef.current);
    messageHideTimeoutRef.current = setTimeout(() => setMessage(''), 3000);
  }, [scene]);

  /**
   * 标记为外部触发说话（避免重复）
   */
  const markExternalSpoken = useCallback((state: string) => {
    lastExternalSpokenStateRef.current = state;
  }, []);

  // 监听状态变化，管理对话
  useEffect(() => {
    if (!isInitializedRef.current) {
      console.log('[对话管理] 未初始化，跳过');
      return;
    }
    
    const config = getCurrentConfig();
    const stateChanged = previousStateRef.current !== animationState;
    
    console.log('[对话管理] 检查状态变化', { 
      previous: previousStateRef.current, 
      current: animationState, 
      changed: stateChanged 
    });
    
    if (!stateChanged) return;
    
    console.log(`[对话状态切换] ${previousStateRef.current} -> ${animationState}`, config);
    previousStateRef.current = animationState;
    
    // 状态切换时更新对话内容（仅调度，不总是立刻说话）
    const spokeExternally = lastExternalSpokenStateRef.current === animationState;
    // 重置标记（仅生效一次）
    lastExternalSpokenStateRef.current = null;

    // 清理旧的说话定时器
    if (messageIntervalRef.current) {
      clearInterval(messageIntervalRef.current);
      messageIntervalRef.current = null;
    }
    if (messageDelayTimeoutRef.current) {
      clearTimeout(messageDelayTimeoutRef.current);
      messageDelayTimeoutRef.current = null;
    }
    if (messageHideTimeoutRef.current) {
      clearTimeout(messageHideTimeoutRef.current);
      messageHideTimeoutRef.current = null;
    }

    // 根据状态配置决定说话策略
    const isLoop = config.playMode === 'loop';
    if (animationState === 'default') {
      // 默认状态：首次3秒后说，之后每10秒
      messageDelayTimeoutRef.current = setTimeout(() => {
        const currentState = useMascotAnimationStore.getState().currentState;
        if (currentState === 'default') {
          speakOnceForState('default');
          messageIntervalRef.current = setInterval(() => {
            const s = useMascotAnimationStore.getState().currentState;
            if (s === 'default') {
              speakOnceForState('default');
            }
          }, 10000);
        }
      }, 3000);
    } else if (animationState === 'dragging') {
      // 拖起：进入时立刻说（若外部已说则不重复），之后每6秒
      if (!spokeExternally) {
        speakOnceForState('dragging');
      }
      messageIntervalRef.current = setInterval(() => {
        const s = useMascotAnimationStore.getState().currentState;
        if (s === 'dragging') {
          speakOnceForState('dragging');
        }
      }, 6000);
    } else if (isLoop) {
      // 其他循环状态：维持之前规则（首次5秒，之后每10秒）
      messageDelayTimeoutRef.current = setTimeout(() => {
        const currentState = useMascotAnimationStore.getState().currentState;
        if (currentState === animationState) {
          speakOnceForState(animationState);
          messageIntervalRef.current = setInterval(() => {
            const s = useMascotAnimationStore.getState().currentState;
            if (s === animationState) {
              speakOnceForState(animationState);
            }
          }, 10000);
        }
      }, 5000);
    } else {
      // 非循环状态：进入时立即说一次（若外部已说则不重复），不再重复
      if (!spokeExternally) {
        speakOnceForState(animationState);
      }
    }
  }, [animationState, getCurrentConfig, speakOnceForState]);

  /**
   * 初始化对话系统
   */
  const initializeDialogue = useCallback(() => {
    isInitializedRef.current = true;
    previousStateRef.current = animationState;
  }, [animationState]);

  /**
   * 清理所有定时器
   */
  const cleanup = useCallback(() => {
    if (messageIntervalRef.current) {
      clearInterval(messageIntervalRef.current);
      messageIntervalRef.current = null;
    }
    if (messageHideTimeoutRef.current) {
      clearTimeout(messageHideTimeoutRef.current);
      messageHideTimeoutRef.current = null;
    }
    if (messageDelayTimeoutRef.current) {
      clearTimeout(messageDelayTimeoutRef.current);
      messageDelayTimeoutRef.current = null;
    }
  }, []);

  return {
    message,
    setMessage,
    speakOnceForState,
    setInitialMessage,
    markExternalSpoken,
    initializeDialogue,
    cleanup,
  };
};
