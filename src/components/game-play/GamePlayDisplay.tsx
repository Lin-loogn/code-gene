/**
 * 游戏游玩展示组件
 * 单一职责：根据宽高比模式显示游戏内容
 */
import React, { useRef, useState, useEffect } from 'react';
import bg03Image from '@/assets/images/bg03.jpg';
import { GAME_SERVER_CONFIG } from '@/utils/constants';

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

  // 根据宽高比确定游戏尺寸
  const getGameSize = () => {
    if (aspectRatio === '16:9') {
      return { width: 1280, height: 720 };
    } else {
      // 9:16模式 - 根据容器尺寸计算，保持9:16比例
      if (containerSize.height > 0 && containerSize.width > 0) {
        // 计算基于高度的宽度
        const widthByHeight = containerSize.height * 9 / 16;
        // 计算基于宽度的高度
        const heightByWidth = containerSize.width * 16 / 9;
        
        // 选择较小的尺寸以确保完全适应容器
        if (widthByHeight <= containerSize.width) {
          // 以高度为准
          return { width: Math.floor(widthByHeight), height: containerSize.height };
        } else {
          // 以宽度为准
          return { width: containerSize.width, height: Math.floor(heightByWidth) };
        }
      }
      return { width: 720, height: 1280 };
    }
  };
  
  const gameSize = getGameSize();

  // 根据宽高比选择背景图片 - 9:16和16:9使用相同的背景图片
  const backgroundImage = bg03Image;

  if (aspectRatio === '9:16') {
    // 9:16 模式 - 垂直布局
    return (
      <div 
        ref={containerRef}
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
            className="relative bg-gradient-to-br from-blue-400 via-cyan-400 to-sky-300 shadow-2xl overflow-hidden rounded-2xl"
            style={{
              width: `${Math.min(gameSize.width, containerSize.width - 32)}px`,
              height: `${Math.min(gameSize.height, containerSize.height - 32)}px`,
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
            
            {/* 游戏内容区 - 使用iframe渲染2333端口的游戏 */}
            <div className="absolute inset-0">
              <iframe
                src={GAME_SERVER_CONFIG.BASE_URL}
                className="w-full h-full border-0 rounded-2xl"
                title={gameName}
                allow="fullscreen; autoplay; encrypted-media; picture-in-picture"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
                scrolling="no"
                style={{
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
  }

  // 16:9 模式 - 水平布局（原有逻辑）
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
      
      {/* 游戏区 - 16:9比例，居中显示 */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div 
          className="relative bg-gradient-to-br from-blue-400 via-cyan-400 to-sky-300 shadow-2xl overflow-hidden rounded-2xl"
          style={{
            width: '100%',
            aspectRatio: '16/9',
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
          
          {/* 游戏内容区 - 使用iframe渲染2333端口的游戏 */}
          <div className="absolute inset-0">
            <iframe
              src={GAME_SERVER_CONFIG.BASE_URL}
              className="w-full h-full border-0 rounded-2xl"
              title={gameName}
              allow="fullscreen; autoplay; encrypted-media; picture-in-picture"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
              scrolling="no"
              style={{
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
              <div className="bg-white/95 backdrop-blur-lg rounded-3xl px-12 py-10 shadow-2xl text-center border-4 border-sky-200">
                <div className="text-7xl mb-6 animate-pulse">⏸️</div>
                <h2 className="text-4xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent mb-3">游戏已暂停</h2>
                <p className="text-lg text-gray-600">点击继续按钮恢复游戏</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
