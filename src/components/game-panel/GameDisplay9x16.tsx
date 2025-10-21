/**
 * 9:16模式游戏展示组件
 * 单一职责：在9:16模式下显示游戏内容
 */
import React, { useEffect, useRef } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { loadGameInIframe, setupGameErrorHandler, reloadGame } from '@/services/gameRunner';
import { Loader2 } from 'lucide-react';
import bg04Image from '../../assets/images/bg04.jpeg';


export const GameDisplay9x16: React.FC = () => {
  const { currentGame, updateGameStatus } = useGameStore();
  const iframeRef = useRef<HTMLIFrameElement>(null);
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
  
  // 加载游戏
  useEffect(() => {
    if (currentGame && iframeRef.current) {
      try {
        updateGameStatus('loading');
        
        // 设置错误处理
        setupGameErrorHandler(iframeRef.current, (error) => {
          updateGameStatus('error', error);
        });
        
        // 加载游戏
        loadGameInIframe(iframeRef.current, currentGame.config.code);
        
        // 模拟加载完成
        setTimeout(() => {
          updateGameStatus('running');
        }, 1000);
      } catch (error) {
        console.error('Load game error:', error);
        updateGameStatus('error', '游戏加载失败');
      }
    }
  }, [currentGame?.config.id]);
  
  // 重新加载游戏
  const handleReload = () => {
    if (iframeRef.current && currentGame) {
      updateGameStatus('loading');
      reloadGame(iframeRef.current);
      
      setTimeout(() => {
        updateGameStatus('running');
      }, 1000);
    }
  };
  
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
        {/* 游戏显示区域 - 固定尺寸468×864，带半透明黑色外边缘线 */}
        <div 
          className="relative bg-black overflow-hidden outline outline-[4px] outline-black/50"
          style={{
            width: `${gameSize.width}px`,
            height: `${gameSize.height}px`
          }}
        >
          <iframe
            ref={iframeRef}
            className="w-full h-full border-0"
            title="Game Display 9x16"
            sandbox="allow-scripts allow-same-origin"
          />
          
          {/* 加载状态遮罩 */}
          {currentGame?.status === 'loading' && (
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/95 via-pink-600/95 to-rose-600/95 flex flex-col items-center justify-center">
              <div className="w-28 h-28 bg-white flex items-center justify-center shadow-2xl mb-6 animate-bounce border-4 border-white/50">
                <span className="text-7xl">🎮</span>
              </div>
              <Loader2 className="w-16 h-16 text-white animate-spin mb-4" />
              <p className="text-white text-3xl font-bold font-kids mb-2">魔法师正在施法...</p>
              <p className="text-white/90 text-xl">✨ 马上就好啦！✨</p>
              <div className="mt-6 flex gap-3">
                <span className="text-2xl animate-bounce">🔮</span>
                <span className="text-2xl animate-bounce delay-200">✨</span>
                <span className="text-2xl animate-bounce delay-500">🎪</span>
              </div>
            </div>
          )}
          
          {/* 错误状态 */}
          {currentGame?.status === 'error' && (
            <div className="absolute inset-0 bg-gradient-to-br from-orange-100/98 to-red-100/98 flex flex-col items-center justify-center p-8">
              <div className="bg-white px-10 py-8 shadow-2xl border-4 border-orange-300 text-center max-w-md">
                <div className="text-8xl mb-6 animate-bounce">😢</div>
                <p className="text-3xl font-bold text-gray-800 mb-4 font-kids">哎呀，魔法失效了～</p>
                <p className="text-lg text-gray-600 mb-4">{currentGame.error || '游戏暂时无法启动'}</p>
                <p className="text-base text-gray-500 mb-6">别担心，我们再试一次就好啦！</p>
                <button
                  onClick={handleReload}
                  className="px-8 py-4 bg-gradient-to-br from-orange-400 to-red-400 text-white font-bold text-xl hover:from-orange-500 hover:to-red-500 transition-all shadow-xl transform hover:scale-110 border-3 border-white/50"
                >
                  🔄 再施一次魔法
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
