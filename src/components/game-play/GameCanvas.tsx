/**
 * 游戏画布容器组件
 * 单一职责：加载和显示游戏iframe
 */
import React, { useEffect, useRef, useState } from 'react';
import { GameConfig } from '@/types/gameplay';
import { Loader2 } from 'lucide-react';

interface GameCanvasProps {
  gameId: string;
  gameConfig: GameConfig;
  onGameLoad?: () => void;
  onGameStateChange?: (state: any) => void;
  isPaused: boolean;
  isMuted: boolean;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({
  gameId,
  gameConfig,
  onGameLoad: _onGameLoad,
  onGameStateChange,
  isPaused,
  isMuted
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  
  // 模拟加载进度
  useEffect(() => {
    setIsLoading(true);
    setLoadProgress(0);
    
    const progressInterval = setInterval(() => {
      setLoadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return prev;
        }
        return prev + 10;
      });
    }, 200);
    
    return () => clearInterval(progressInterval);
  }, [gameId]);
  
  // iframe加载完成
  // const handleIframeLoad = () => {
  //   setLoadProgress(100);
  //   setTimeout(() => {
  //     setIsLoading(false);
  //     onGameLoad?.();
  //   }, 300);
  // };
  
  // 监听游戏内消息（postMessage通信）
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // 安全检查
      if (event.origin !== window.location.origin) return;
      
      const { type, data } = event.data;
      
      switch (type) {
        case 'gameStateChange':
          onGameStateChange?.(data);
          break;
        case 'scoreUpdate':
          // 处理分数更新
          break;
        case 'gameOver':
          // 处理游戏结束
          break;
        default:
          break;
      }
    };
    
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onGameStateChange]);
  
  // 暂停/继续控制
  useEffect(() => {
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage({
        type: 'pauseControl',
        paused: isPaused
      }, '*');
    }
  }, [isPaused]);
  
  // 音效控制
  useEffect(() => {
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage({
        type: 'soundControl',
        muted: isMuted
      }, '*');
    }
  }, [isMuted]);
  
  return (
    <div className="relative flex-1 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-[28px] shadow-2xl border-6 border-sky-300 overflow-hidden">
      {/* 加载遮罩 */}
      {isLoading && (
        <div className="absolute inset-0 bg-gradient-to-br from-sky-900/95 via-blue-900/95 to-cyan-900/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          {/* 加载动画 */}
          <div className="relative mb-8">
            <Loader2 className="w-20 h-20 text-sky-400 animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 bg-sky-400/20 rounded-full animate-ping"></div>
            </div>
          </div>
          
          {/* 游戏信息 */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">
              {gameConfig.title}
            </h2>
            <p className="text-sky-300 text-lg">
              游戏加载中...
            </p>
          </div>
          
          {/* 进度条 */}
          <div className="w-64 h-3 bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-400 transition-all duration-300 ease-out rounded-full"
              style={{ width: `${loadProgress}%` }}
            ></div>
          </div>
          <p className="text-sky-300 mt-3 text-sm">{loadProgress}%</p>
          
          {/* 装饰元素 */}
          <div className="absolute top-10 left-10 text-4xl animate-bounce">🎮</div>
          <div className="absolute top-10 right-10 text-4xl animate-bounce delay-300">✨</div>
          <div className="absolute bottom-10 left-1/4 text-3xl animate-pulse">⭐</div>
          <div className="absolute bottom-10 right-1/4 text-3xl animate-pulse delay-500">🌟</div>
        </div>
      )}

      {/* 游戏iframe - 暂时注释，等待游戏运行器实现 */}
      {/* <iframe
        ref={iframeRef}
        title={gameConfig.title}
        src={`/game-runner.html?id=${gameId}`}
        onLoad={handleIframeLoad}
        className="w-full h-full border-none"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        sandbox="allow-scripts allow-same-origin allow-forms"
      /> */}
      
      {/* 游戏暂停遮罩 */}
      {isPaused && !isLoading && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center">
          <div className="text-center">
            <div className="text-8xl mb-4 animate-pulse">⏸️</div>
            <h2 className="text-4xl font-bold text-white mb-2">游戏已暂停</h2>
            <p className="text-xl text-gray-300">点击继续按钮恢复游戏</p>
          </div>
        </div>
      )}
    </div>
  );
};

