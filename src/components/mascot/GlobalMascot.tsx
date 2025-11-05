/**
 * 全局吉祥物组件
 * 单一职责：在应用层级渲染唯一的吉祥物，实现跨页面连续性
 */
import React, { useEffect, useMemo, useState, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { EnhancedMascot } from './EnhancedMascot';
import { useMascotStore } from '@/store/useMascotStore';
import { useUIStore } from '@/store/useUIStore';
import type { Scene } from './types';

// 路由路径到场景的映射
const ROUTE_TO_SCENE: Record<string, Scene> = {
  '/': 'home',
  '/select': 'select',
  '/config': 'config',
  '/development': 'development',
  '/play': 'play',
};

// 各场景的默认位置（考虑吉祥物大小 256x256）
// 暂时未使用，保留供将来参考
/*
const SCENE_POSITIONS: Record<Scene, { x: number; y: number }> = {
  home: { 
    x: typeof window !== 'undefined' ? window.innerWidth / 2 - 128 : 500, 
    y: typeof window !== 'undefined' ? window.innerHeight / 2 - 128 : 400 
  },
  select: { 
    // 左侧区域的中心 - 内容居中，左右等宽，计算左侧区域的中心
    x: typeof window !== 'undefined' ? (() => {
      const padding = 24; // px-6的24px padding
      const contentWidth = 1200; // 中间内容宽度
      const availableWidth = window.innerWidth - padding * 2;
      const actualContentWidth = Math.min(contentWidth, availableWidth);
      const leftWidth = (availableWidth - actualContentWidth) / 2;
      // 左侧区域中心 = padding + leftWidth / 2 - 128 (吉祥物中心偏移)
      return padding + leftWidth / 2 - 128;
    })() : 100,
    y: typeof window !== 'undefined' ? 64 + (window.innerHeight - 64) / 2 - 128 : 300
  },
  config: { 
    // 与 select 相同的左侧区域中心位置
    x: typeof window !== 'undefined' ? (() => {
      const padding = 24; // px-6的24px padding
      const contentWidth = 1200; // 中间内容宽度
      const availableWidth = window.innerWidth - padding * 2;
      const actualContentWidth = Math.min(contentWidth, availableWidth);
      const leftWidth = (availableWidth - actualContentWidth) / 2;
      // 左侧区域中心 = padding + leftWidth / 2 - 128 (吉祥物中心偏移)
      return padding + leftWidth / 2 - 128;
    })() : 100,
    y: typeof window !== 'undefined' ? 64 + (window.innerHeight - 64) / 2 - 128 : 300
  },
  development: { 
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400
  },
  play: { 
    // 左侧 300px 区域的中心
    x: typeof window !== 'undefined' ? (300 / 2) - 128 : 0,
    // 内容区域的中心，整个页面高度
    y: typeof window !== 'undefined' ? (window.innerHeight / 2) - 128 : 0
  },
};
*/

export const GlobalMascot: React.FC = () => {
  const location = useLocation();
  const { globalPosition, setGlobalPosition, transitionToScene, currentScene, setCurrentScene } = useMascotStore();
  const { gameAspectRatio } = useUIStore();
  
  // 游戏开发页面的特殊状态
  const [, setFocusedPanel] = useState<'chat' | 'game'>('chat');
  const [isDragging, setIsDragging] = useState(false);
  const lastFocusedPanelRef = useRef<'chat' | 'game'>('chat');
  const isInitializedRef = useRef<boolean>(false);
  
  // 根据路由确定当前场景
  const scene = useMemo((): Scene => {
    // 匹配路由路径
    for (const [path, sceneValue] of Object.entries(ROUTE_TO_SCENE)) {
      if (location.pathname === path) {
        return sceneValue;
      }
      // 处理动态路由（如 /play/:gameId）
      if (path.includes(':') && location.pathname.startsWith(path.split(':')[0])) {
        return sceneValue;
      }
    }
    // 特殊处理：游戏开发页面
    if (location.pathname.startsWith('/development')) {
      return 'development';
    }
    // 特殊处理：游戏游玩页面
    if (location.pathname.startsWith('/play')) {
      return 'play';
    }
    return 'home';
  }, [location.pathname]);
  
  // 计算游戏开发页面的各面板中心位置
  const calculateDevelopmentPanelCenter = useCallback((panel: 'chat' | 'game') => {
    if (typeof window === 'undefined') return { x: 0, y: 0 };
    
    const headerHeight = 64;
    const contentHeight = window.innerHeight - headerHeight;
    const centerY = headerHeight + (contentHeight / 2) - 128;
    
    if (gameAspectRatio === '16:9') {
      // 16:9布局
      const padding = 32;
      const chatWidth = 440;
      const gap = 32;
      
      if (panel === 'chat') {
        const centerX = padding + (chatWidth / 2) - 128;
        return { x: centerX, y: centerY };
      } else {
        const gameWidth = window.innerWidth - padding * 2 - chatWidth - gap;
        const centerX = padding + chatWidth + gap + (gameWidth / 2) - 128;
        return { x: centerX, y: centerY };
      }
    } else {
      // 9:16布局
      const leftPadding = 30;
      const gap = 30;
      const rightPadding = 30;
      const rightPanelWidth = 80; // 右侧信息栏宽度
      
      // 计算游戏部分的宽度（包含游戏展示和右侧信息栏）
      // 游戏展示部分高度 = contentHeight - 48 (py-6 * 2) - 20 (上下各10px)
      const gameDisplayHeight = contentHeight - 48 - 20;
      // 游戏展示部分宽度（9:16比例）
      const gameDisplayWidth = Math.floor(gameDisplayHeight * 9 / 16);
      // 游戏部分总宽度 = 游戏展示宽度 + 20 (左右各10px边距) + 右侧信息栏宽度
      const gamePanelWidth = gameDisplayWidth + 20 + rightPanelWidth;
      
      if (panel === 'chat') {
        // AI聊天部分中心：左边界 + AI聊天部分宽度/2
        const chatWidth = window.innerWidth - leftPadding - gap - gamePanelWidth - rightPadding;
        const centerX = leftPadding + (chatWidth / 2) - 128;
        return { x: centerX, y: centerY };
      } else {
        // 游戏整体部分中心：AI聊天部分右边界 + gap + 游戏部分宽度/2
        const chatWidth = window.innerWidth - leftPadding - gap - gamePanelWidth - rightPadding;
        const centerX = leftPadding + chatWidth + gap + (gamePanelWidth / 2) - 128;
        return { x: centerX, y: centerY };
      }
    }
  }, [gameAspectRatio]);
  
  // 判断吉祥物在哪一侧
  const getMascotSide = useCallback(() => {
    if (typeof window === 'undefined') return 'game';
    
    if (gameAspectRatio === '16:9') {
      // 16:9布局
      const chatWidth = 440;
      const padding = 32;
      const chatRightEdge = padding + chatWidth;
      return globalPosition.x < chatRightEdge ? 'chat' : 'game';
    } else {
      // 9:16布局
      const leftPadding = 30;
      const gap = 30;
      const rightPadding = 30;
      const rightPanelWidth = 80;
      const contentHeight = window.innerHeight - 64;
      const gameDisplayHeight = contentHeight - 48 - 20;
      const gameDisplayWidth = Math.floor(gameDisplayHeight * 9 / 16);
      const gamePanelWidth = gameDisplayWidth + 20 + rightPanelWidth;
      const chatWidth = window.innerWidth - leftPadding - gap - gamePanelWidth - rightPadding;
      const chatRightEdge = leftPadding + chatWidth;
      return globalPosition.x < chatRightEdge ? 'chat' : 'game';
    }
  }, [globalPosition.x, gameAspectRatio]);
  
  // 游戏开发页面的面板聚焦处理
  useEffect(() => {
    if (scene !== 'development') return;
    
    const handlePanelFocus = (event: CustomEvent<{ panel: 'chat' | 'game' }>) => {
      const panel = event.detail.panel;
      
      if (!isDragging) {
        // 只有当聚焦改变（换焦）且吉祥物在当前聚焦侧时，才移动到另一侧
        const previousPanel = lastFocusedPanelRef.current;
        const currentSide = getMascotSide();
        
        // 只有换焦时（之前聚焦和当前聚焦不同）才会移动
        if (previousPanel !== panel && currentSide === panel) {
          // 吉祥物在当前聚焦侧，移动到另一侧
          const targetPanel = panel === 'chat' ? 'game' : 'chat';
          const newPos = calculateDevelopmentPanelCenter(targetPanel);
          setGlobalPosition(newPos);
          
          // 触发聚焦位移动画
          import('@/utils/mascotAnimationTriggers').then(({ triggerFocusMove }) => {
            triggerFocusMove();
          });
        }
        
        // 更新最后聚焦的面板
        lastFocusedPanelRef.current = panel;
      }
      
      setFocusedPanel(panel);
    };

    // 处理样式切换后的特殊聚焦逻辑
    const handleAspectRatioChanged = (event: CustomEvent<{ targetPanel: 'chat' | 'game'; uiFocus: 'chat' | 'game' }>) => {
      const { targetPanel, uiFocus } = event.detail;
      
      // 直接移动吉祥物到目标位置
      const newPos = calculateDevelopmentPanelCenter(targetPanel);
      setGlobalPosition(newPos);
      lastFocusedPanelRef.current = uiFocus;
      
      // 触发聚焦位移动画
      import('@/utils/mascotAnimationTriggers').then(({ triggerFocusMove }) => {
        triggerFocusMove();
      });
      
      // 设置UI聚焦状态
      setFocusedPanel(uiFocus);
    };
    
    window.addEventListener('dev-panel-focus' as any, handlePanelFocus);
    window.addEventListener('aspect-ratio-changed' as any, handleAspectRatioChanged);
    return () => {
      window.removeEventListener('dev-panel-focus' as any, handlePanelFocus);
      window.removeEventListener('aspect-ratio-changed' as any, handleAspectRatioChanged);
    };
  }, [scene, isDragging, getMascotSide, calculateDevelopmentPanelCenter, setGlobalPosition, gameAspectRatio]);
  
  // 页面切换时触发快速位移动画
  useEffect(() => {
    if (scene !== currentScene) {
      // 所有页面切换，只更新场景，不改变位置
      setCurrentScene(scene);
      
      // 触发快速位移动画（页面切换）
      if (isInitializedRef.current) {
        import('@/utils/mascotAnimationTriggers').then(({ triggerQuickMove }) => {
          triggerQuickMove();
        });
      }
    }
  }, [scene, currentScene, setCurrentScene]);
  
  // 监听配置覆盖层关闭事件，移动吉祥物到游戏面板中心并聚焦到AI聊天
  useEffect(() => {
    if (scene !== 'development') return;
    
    const handleConfigOverlayClosed = () => {
      // 移动吉祥物到游戏面板中心
      const targetPosition = calculateDevelopmentPanelCenter('game');
      setGlobalPosition(targetPosition);
      setFocusedPanel('chat');
      lastFocusedPanelRef.current = 'chat';
      
      // 触发聚焦位移动画
      import('@/utils/mascotAnimationTriggers').then(({ triggerFocusMove }) => {
        triggerFocusMove();
      });
    };
    
    window.addEventListener('config-overlay-closed' as any, handleConfigOverlayClosed);
    return () => {
      window.removeEventListener('config-overlay-closed' as any, handleConfigOverlayClosed);
    };
  }, [scene, calculateDevelopmentPanelCenter, setGlobalPosition, setFocusedPanel]);
  
  // 处理位置变化（拖动）
  const handlePositionChange = (newPosition: { x: number; y: number }) => {
    setGlobalPosition(newPosition);
  };
  
  // 处理拖动开始
  const handleDragStart = useCallback(() => {
    setIsDragging(true);
    if (scene === 'development') {
      window.dispatchEvent(new CustomEvent('mascot-drag-start'));
    }
  }, [scene]);
  
  // 处理拖动结束
  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
    if (scene === 'development') {
      setFocusedPanel(lastFocusedPanelRef.current);
      window.dispatchEvent(new CustomEvent('mascot-drag-end', {
        detail: { focusedPanel: lastFocusedPanelRef.current }
      }));
    }
  }, [scene]);
  
  // 初始化标记
  useEffect(() => {
    isInitializedRef.current = true;
  }, []);
  
  // 只在非动画测试页面显示吉祥物
  if (location.pathname === '/animation-test') {
    return null;
  }
  
  return (
    <EnhancedMascot
      scene={scene}
      initialPosition={globalPosition}
      onPositionChange={handlePositionChange}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className="fixed z-[9999]"
    />
  );
};

