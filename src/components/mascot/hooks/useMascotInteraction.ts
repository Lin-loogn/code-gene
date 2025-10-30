/**
 * 吉祥物交互处理Hook
 * 单一职责：处理拖拽、点击等交互逻辑
 */
import { useState, useRef, useCallback } from 'react';
import { useMascotAnimationStore } from '@/store/useMascotAnimationStore';
import { getRandomDialogue } from '@/utils/mascotDialogues';
import type { Scene } from '../types';

export interface Position {
  x: number;
  y: number;
}

interface UseMascotInteractionProps {
  scene: Scene;
  initialPosition?: Position;
  onPositionChange?: (position: Position) => void;
  onDragStart?: () => void;
  onDragEnd?: () => void;
  speakOnceForState: (stateKey: string) => void;
}

export const useMascotInteraction = ({
  scene,
  initialPosition,
  onPositionChange,
  onDragStart,
  onDragEnd,
  speakOnceForState,
}: UseMascotInteractionProps) => {
  const setAnimationState = useMascotAnimationStore((state) => state.setState);
  const forceSetState = useMascotAnimationStore((state) => state.forceSetState);
  
  // 安全的默认位置
  const safeInitialPosition = initialPosition || {
    x: 50,
    y: typeof window !== 'undefined' ? Math.max(50, window.innerHeight - 350) : 450
  };

  // 状态
  const [localPosition, setLocalPosition] = useState<Position>(safeInitialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  
  // Refs
  const isDraggingRef = useRef(false);
  const dragOffsetRef = useRef<Position>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const dragCheckTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastExternalSpokenStateRef = useRef<string | null>(null);

  // 鼠标移动处理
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

  // 鼠标释放处理
  const handleMouseUp = useCallback(() => {
    if (!isDraggingRef.current) return;
    
    // 从 store 获取最新的状态，而不是从闭包
    const currentState = useMascotAnimationStore.getState().currentState;
    
    console.log('[拖动] handleMouseUp 触发', { currentState, isDragging: isDraggingRef.current });
    
    // 清除拖动检测定时器
    if (dragCheckTimerRef.current) {
      clearTimeout(dragCheckTimerRef.current);
      dragCheckTimerRef.current = null;
    }
    
    const wasDragging = currentState === 'dragging';
    
    isDraggingRef.current = false;
    setIsDragging(false);
    
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleMouseUp);
    window.removeEventListener('mouseleave', handleMouseUp);
    
    // 如果在拖动状态，切换到拖动结束状态
    if (wasDragging) {
      console.log('[拖动结束] 切换到 dragged 状态 - 当前状态:', currentState);
      setAnimationState('dragged');
      console.log('[拖动结束] 设置dragged状态后 - 新状态:', useMascotAnimationStore.getState().currentState);
      // 落地后立刻说一次，并标记为外部触发
      speakOnceForState('dragged');
      lastExternalSpokenStateRef.current = 'dragged';
    } else {
      console.log('[拖动结束] 未达到0.3秒，不是拖动状态 - 当前状态:', currentState);
    }
    
    onDragEnd?.();
  }, [handleMouseMove, onDragEnd, setAnimationState, speakOnceForState]);

  // 鼠标按下处理
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    
    setLocalPosition({ x: rect.left, y: rect.top });
    dragOffsetRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    
    setHasMoved(false);
    isDraggingRef.current = true;
    setIsDragging(true);
    
    // 清除旧的拖动检测定时器
    if (dragCheckTimerRef.current) {
      clearTimeout(dragCheckTimerRef.current);
    }
    
    // 0.3秒后如果还在拖动，进入拖动状态
    dragCheckTimerRef.current = setTimeout(() => {
      if (isDraggingRef.current) {
        console.log('[拖动检测] 进入拖动状态 - 当前状态:', useMascotAnimationStore.getState().currentState);
        setAnimationState('dragging');
        console.log('[拖动检测] 设置拖动状态后 - 新状态:', useMascotAnimationStore.getState().currentState);
        // 进入拖起后立刻说一次，并标记为外部触发
        speakOnceForState('dragging');
        lastExternalSpokenStateRef.current = 'dragging';
      } else {
        console.log('[拖动检测] 0.3秒后已不在拖动状态');
      }
    }, 300);
    
    onDragStart?.();
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseleave', handleMouseUp);
  }, [handleMouseMove, handleMouseUp, onDragStart, setAnimationState, speakOnceForState]);

  // 点击处理
  const handleClick = useCallback((e: React.MouseEvent) => {
    // 阻止事件冒泡，避免与拖动冲突
    e.stopPropagation();
    
    if (hasMoved) {
      setHasMoved(false);
      return;
    }
    
    console.log('[单击交互] 强制触发');
    
    // 强制切换到 click 状态（状态切换时会自动更新对话）
    console.log('[单击交互] 强制切换到 click 状态');
    forceSetState('click');
    speakOnceForState('click');
  }, [hasMoved, forceSetState, speakOnceForState]);

  // 清理函数
  const cleanup = useCallback(() => {
    if (dragCheckTimerRef.current) {
      clearTimeout(dragCheckTimerRef.current);
    }
  }, []);

  return {
    localPosition,
    setLocalPosition,
    isDragging,
    containerRef,
    handleMouseDown,
    handleClick,
    cleanup,
  };
};
