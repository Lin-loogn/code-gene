/**
 * 游戏游玩展示组件
 * 单一职责：根据宽高比模式显示游戏内容
 */
import React, { useRef, useState, useEffect } from 'react';
import bg03Image from '@/assets/images/bg03.jpg';
import { GameDisplay16x9 } from './GameDisplay16x9';
import { GameDisplay9x16 } from './GameDisplay9x16';

interface GamePlayDisplayProps {
  aspectRatio: '16:9' | '9:16';
  gameName: string;
  isPaused?: boolean;
}

export const GamePlayDisplay: React.FC<GamePlayDisplayProps> = ({
  aspectRatio,
  gameName,
  isPaused = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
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

  // 根据宽高比选择背景图片 - 9:16和16:9使用相同的背景图片
  const backgroundImage = bg03Image;

  return (
    <div ref={containerRef} className="h-full">
      {aspectRatio === '9:16' ? (
        <GameDisplay9x16
          gameName={gameName}
          isPaused={isPaused}
          containerSize={containerSize}
          backgroundImage={backgroundImage}
        />
      ) : (
        <GameDisplay16x9
          gameName={gameName}
          isPaused={isPaused}
          containerSize={containerSize}
          backgroundImage={backgroundImage}
        />
      )}
    </div>
  );
};