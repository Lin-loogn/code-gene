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
  const [containerSize, setContainerSize] = React.useState({ width: 0, height: 0 });
  
  // 固定游戏尺寸：468×864像素
  const gameSize = { width: 468, height: 864 };
  
  // 计算容器尺寸 - 根据高度计算9.5:16比例
  const calculateContainerSize = () => {
    if (containerRef.current) {
      const containerHeight = containerRef.current.clientHeight;
      // 9.5:16比例，高度为容器高度，宽度 = 高度 * 9.5 / 16
      const width = Math.floor(containerHeight * 9.5 / 16);
      setContainerSize({ width, height: containerHeight });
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
      {/* 游戏展示容器 - 9.5:16比例，根据高度计算宽度，圆角设计 */}
      <div 
        className="relative flex items-center justify-center rounded-[32px] overflow-hidden"
        style={{
          width: `${containerSize.width}px`,
          height: `${containerSize.height}px`,
          backgroundImage: `url(${bg04Image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* 背景透明度遮罩 */}
        <div className="absolute inset-0 bg-white/30 rounded-[32px]"></div>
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
