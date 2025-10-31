/**
 * 9:16模式游戏展示组件
 * 单一职责：在9:16模式下显示游戏内容
 */
import React, { useRef } from 'react';
import { GameWebView } from './GameWebView';
import bg04Image from '../../assets/images/bg04.jpeg';
import { GAME_SERVER_CONFIG_9x16 } from '@/utils/constants';


export const GameDisplay9x16: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [gameSize, setGameSize] = React.useState({ width: 0, height: 0 });
  
  // 计算容器尺寸 - 根据高度计算9:16比例
  const calculateContainerSize = () => {
    if (containerRef.current) {
      const containerHeight = containerRef.current.clientHeight;
      // 游戏内容高度为容器高度-20px（上下各留10px）
      const gameHeight = containerHeight - 20;
      // 9:16比例，宽度 = 高度 * 9 / 16
      const gameWidth = Math.floor(gameHeight * 9 / 16);
      setGameSize({ width: gameWidth, height: gameHeight });
    }
  };

  // 监听容器尺寸变化
  React.useEffect(() => {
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
  
  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center"
    >
      {/* 游戏展示容器 - 背景容器宽度为游戏宽度+20px，高度为容器高度 */}
      <div 
        className="relative flex items-center justify-center"
        style={{
          width: `${gameSize.width + 20}px`,
          height: `${gameSize.height + 20}px`,
          backgroundImage: `url(${bg04Image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* 背景透明度遮罩 */}
        <div className="absolute inset-0 bg-white/30"></div>
        {/* 游戏显示区域 - 使用WebView组件 */}
        <GameWebView
          width={gameSize.width}
          height={gameSize.height}
          title="Game Display 9x16"
          serverUrl={GAME_SERVER_CONFIG_9x16.BASE_URL}
        />
      </div>
    </div>
  );
};
