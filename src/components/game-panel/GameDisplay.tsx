import React, { useEffect, useRef } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { useUIStore } from '@/store/useUIStore';
import { loadGameInIframe, setupGameErrorHandler, reloadGame } from '@/services/gameRunner';
import { Loader2 } from 'lucide-react';
import animeSkyBackground from '../../assets/images/bg01.jpeg';

interface GameDisplayProps {
  showHeader?: boolean;
}

export const GameDisplay: React.FC<GameDisplayProps> = () => {
  const { currentGame, updateGameStatus } = useGameStore();
  const { gameAspectRatio } = useUIStore();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  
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
        
        // 模拟加载完成（实际中可以监听iframe的load事件）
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
    <div className="relative w-full h-full flex flex-col">
      {/* 游戏内容区 */}
      <div 
        className="flex-1 relative flex items-center justify-center"
        style={{
          backgroundImage: `url(${animeSkyBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* 渐变覆盖层 - 增强对比度 */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/70 via-pink-50/60 to-rose-50/70"></div>
        
        {/* 游戏显示区域 - 根据比例动态调整 */}
        <div className="relative bg-black overflow-hidden shadow-2xl outline outline-[4px] outline-black/50" style={{ 
          width: gameAspectRatio === '16:9' ? '1280px' : '720px',
          height: gameAspectRatio === '16:9' ? '720px' : '1280px'
        }}>
          <iframe
            ref={iframeRef}
            className="w-full h-full border-0"
            title="Game Display"
            sandbox="allow-scripts allow-same-origin"
          />
          
          {/* 加载状态遮罩 - 童趣风格 */}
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
          
          {/* 错误状态 - 温柔儿童化 */}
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

