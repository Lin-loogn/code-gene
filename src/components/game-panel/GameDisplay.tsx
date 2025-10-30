import React, { useRef, useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { useUIStore } from '@/store/useUIStore';
import { GameWebView, GameWebViewRef } from './GameWebView';
import animeSkyBackground from '../../assets/images/bg01.jpeg';

interface GameDisplayProps {
  showHeader?: boolean;
}

export interface GameDisplayRef {
  reloadGame: () => void;
}

export const GameDisplay = forwardRef<GameDisplayRef, GameDisplayProps>((props, ref) => {
  const { gameAspectRatio } = useUIStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const gameWebViewRef = useRef<GameWebViewRef>(null);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  
  // 计算容器尺寸
  const calculateContainerSize = () => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setContainerSize({ width: rect.width, height: rect.height });
    }
  };

  // 监听容器尺寸变化
  useEffect(() => {
    calculateContainerSize();
    
    const resizeObserver = new ResizeObserver(() => {
      calculateContainerSize();
    });
    
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }
    
    return () => {
      resizeObserver.disconnect();
    };
  }, []);
  
  // 根据比例和容器尺寸确定游戏尺寸
  const getGameSize = () => {
    if (gameAspectRatio === '16:9') {
      // 16:9模式 - 使用固定尺寸
      return { width: 1280, height: 720 };
    } else {
      // 9:16模式 - 根据容器高度计算宽度
      if (containerSize.height > 0) {
        // 9:16比例，高度为容器高度，宽度 = 高度 * 9 / 16
        const width = Math.floor(containerSize.height * 9 / 16);
        return { width, height: containerSize.height };
      }
      // 默认尺寸
      return { width: 720, height: 1280 };
    }
  };
  
  const gameSize = getGameSize();
  
  // 暴露重新加载游戏方法给父组件
  useImperativeHandle(ref, () => ({
    reloadGame: () => {
      gameWebViewRef.current?.reload();
    }
  }));
  
  return (
    <div className="relative w-full h-full flex flex-col">
      {/* 游戏内容区 */}
      <div 
        ref={containerRef}
        className="flex-1 relative flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${animeSkyBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* 渐变覆盖层 - 增强对比度 */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/70 via-pink-50/60 to-rose-50/70"></div>
        
        {/* 游戏显示区域 - 使用WebView组件 */}
        <GameWebView
          ref={gameWebViewRef}
          width={gameSize.width}
          height={gameSize.height}
          title="Game Display"
          className="shadow-2xl"
        />
      </div>
    </div>
  );
});

