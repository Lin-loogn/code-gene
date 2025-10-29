/**
 * 全局吉祥物位置管理 Hook
 * 支持位置持久化到 localStorage
 */

import { useState, useEffect } from 'react';

interface Position {
  x: number;
  y: number;
}

const STORAGE_KEY = 'mascot-position';

// 获取初始位置（优先从 localStorage，否则使用默认位置）
const getInitialPosition = (): Position => {
  // 确保在浏览器环境中运行
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return { x: 50, y: 450 }; // SSR 默认位置
  }
  
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // 验证保存的数据是否有效
      if (parsed && typeof parsed.x === 'number' && typeof parsed.y === 'number') {
        return parsed;
      }
    }
  } catch (error) {
    console.warn('Failed to load mascot position:', error);
  }
  
  // 默认位置：左下角
  const windowHeight = window.innerHeight;
  return {
    x: 50,
    y: Math.max(50, windowHeight - 350),
  };
};

// 保存位置到 localStorage
const savePosition = (position: Position) => {
  // 确保在浏览器环境中运行
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return;
  }
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(position));
  } catch (error) {
    console.warn('Failed to save mascot position:', error);
  }
};

// 边界检测：确保吉祥物不会拖出屏幕
const constrainPosition = (position: Position): Position => {
  const mascotWidth = 320; // 吉祥物宽度
  const mascotHeight = 150; // 吉祥物最小可见高度（允许大部分区域超出屏幕底部）
  
  // 安全的方式获取窗口尺寸
  const windowWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
  const windowHeight = typeof window !== 'undefined' ? window.innerHeight : 1080;
  
  return {
    x: Math.max(0, Math.min(position.x, windowWidth - mascotWidth)),
    y: Math.max(0, Math.min(position.y, windowHeight - mascotHeight)),
  };
};

export const useMascotPosition = () => {
  // 使用 lazy initialization 避免初始渲染时的问题
  const [position, setPosition] = useState<Position>(() => getInitialPosition());

  // 更新位置（带边界检测和持久化）
  const updatePosition = (newPosition: Position) => {
    const constrainedPosition = constrainPosition(newPosition);
    setPosition(constrainedPosition);
    savePosition(constrainedPosition);
  };

  // 窗口大小改变时，重新约束位置
  useEffect(() => {
    const handleResize = () => {
      setPosition(prev => constrainPosition(prev));
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  return {
    position,
    updatePosition,
  };
};

