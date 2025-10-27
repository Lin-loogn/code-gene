/**
 * 9:16模式游戏展示组件
 * 单一职责：在9:16模式下显示游戏内容
 */
import React, { useRef, useState, useEffect } from 'react';
import { GAME_SERVER_CONFIG_9x16 } from '@/utils/constants';

interface GameDisplay9x16Props {
  gameName: string;
  isPaused: boolean;
  containerSize: { width: number; height: number };
  backgroundImage: string;
}

export const GameDisplay9x16: React.FC<GameDisplay9x16Props> = ({
  gameName,
  isPaused,
  containerSize,
  backgroundImage
}) => {
  const gameContainerRef = useRef<HTMLDivElement>(null);
  const [gameContainerSize, setGameContainerSize] = useState({ width: 0, height: 0 });
  
  // 计算游戏游玩部分容器的实际尺寸
  useEffect(() => {
    const calculateGameContainerSize = () => {
      if (gameContainerRef.current) {
        const rect = gameContainerRef.current.getBoundingClientRect();
        setGameContainerSize({ width: rect.width, height: rect.height });
      }
    };
    
    calculateGameContainerSize();
    
    const resizeObserver = new ResizeObserver(() => {
      calculateGameContainerSize();
    });
    
    if (gameContainerRef.current) {
      resizeObserver.observe(gameContainerRef.current);
    }
    
    return () => {
      resizeObserver.disconnect();
    };
  }, []);
  
  // 计算缩放比例（让720x1280的游戏占满容器）
  const scale = gameContainerSize.width > 0 && gameContainerSize.height > 0 
    ? Math.min(gameContainerSize.width / 720, gameContainerSize.height / 1280)
    : 1;
  
  return (
    <div 
      className="relative h-full rounded-[24px] shadow-2xl overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* 背景透明度遮罩 */}
      <div className="absolute inset-0 bg-white/50"></div>
      
      {/* 游戏区 - 9:16比例，居中显示 */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div 
          ref={gameContainerRef}
          className="relative bg-gradient-to-br from-blue-400 via-cyan-400 to-sky-300 shadow-2xl overflow-hidden"
          style={{
            width: `${Math.min((containerSize.height - 32) * 9 / 16, containerSize.width - 32)}px`,
            height: `${containerSize.height - 32}px`,
            maxWidth: '100%',
            maxHeight: '100%'
          }}
        >
          {/* 背景装饰 - 轻柔的云朵和光晕 */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-[15%] left-[10%] w-32 h-32 bg-white rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-[20%] right-[15%] w-40 h-40 bg-yellow-200 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-[50%] right-[25%] w-24 h-24 bg-white rounded-full blur-2xl animate-pulse delay-500"></div>
          </div> 
          
          {/* 游戏内容区 - 使用iframe渲染2333端口的游戏，拉伸占满 */}
          <div className="absolute inset-0 overflow-hidden">
            <iframe
              src={GAME_SERVER_CONFIG_9x16.BASE_URL}
              className="w-full h-full border-0"
              title={gameName}
              allow="fullscreen; autoplay; encrypted-media; picture-in-picture"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
              scrolling="no"
              style={{
                width: '720px',
                height: '1280px',
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
                overflow: 'hidden'
              }}
              onError={() => {
                // 如果iframe加载失败，显示占位内容
                console.error('Game iframe failed to load');
              }}
            />
          </div>
          
          {/* 中央状态提示 - 暂停 */}
          {isPaused && (
            <div className="absolute inset-0 bg-white/40 backdrop-blur-md flex items-center justify-center z-30">
              <div className="bg-white/95 backdrop-blur-lg rounded-3xl px-8 py-6 shadow-2xl text-center border-4 border-sky-200">
                <div className="text-5xl mb-4 animate-pulse">⏸️</div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent mb-2">游戏已暂停</h2>
                <p className="text-sm text-gray-600">点击继续按钮恢复游戏</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
