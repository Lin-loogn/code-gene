import React, { useEffect, useRef } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { loadGameInIframe, reloadGame, setupGameErrorHandler } from '@/services/gameRunner';
import { RefreshCw, Loader2 } from 'lucide-react';
import animeSkyBackground from '../../assets/images/bg01.jpeg';

export const GameDisplay: React.FC = () => {
  const { currentGame, updateGameStatus } = useGameStore();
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
    <div className="relative w-full h-full bg-white rounded-3xl shadow-game border-4 border-indigo-300 overflow-hidden flex flex-col transform hover:shadow-4xl transition-shadow duration-300">
      {/* 游戏头部 - 浅蓝紫色 */}
      <div className="flex-shrink-0 bg-gradient-to-r from-indigo-400 to-purple-400 text-white p-4 flex justify-between items-center border-b-4 border-indigo-300 shadow-lg">
        <h2 className="text-lg font-bold">
          {currentGame?.config.title || "暂无游戏运行"}
        </h2>
        <div className="flex gap-2">
          <button className="bg-white text-dark hover:bg-light px-3 py-1.5 rounded-full transition-all shadow-md flex items-center gap-2 text-sm transform hover:-translate-y-0.5">
            <span>▶</span> 运行
          </button>
          <button 
            onClick={handleReload}
            className="bg-accent text-white hover:bg-accent/90 px-3 py-1.5 rounded-full transition-all shadow-md flex items-center gap-2 text-sm transform hover:-translate-y-0.5"
          >
            <RefreshCw className="w-4 h-4" /> 重启
          </button>
        </div>
      </div>
      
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
        {/* 半透明覆盖层 */}
        <div className="absolute inset-0 bg-light/60"></div>
        {/* 16:9 游戏显示区域 - 直角，高度占满，宽度按比例 */}
        <div className="relative bg-black overflow-hidden shadow-2xl" style={{ 
          height: '100%',
          width: 'calc(100vh * 16 / 9 * 0.7)',
          maxWidth: '100%',
          minWidth: 'calc(100% * 9 / 16)'
        }}>
          <iframe
            ref={iframeRef}
            className="w-full h-full border-0"
            title="Game Display"
            sandbox="allow-scripts allow-same-origin"
          />
          
          {/* 加载状态遮罩 */}
          {currentGame?.status === 'loading' && (
            <div className="absolute inset-0 bg-gray-900 bg-opacity-90 flex flex-col items-center justify-center">
              <Loader2 className="w-16 h-16 text-primary animate-spin mb-4" />
              <p className="text-white text-lg">游戏正在加载中...</p>
            </div>
          )}
          
          {/* 错误状态 */}
          {currentGame?.status === 'error' && (
            <div className="absolute inset-0 bg-red-900 bg-opacity-90 flex flex-col items-center justify-center">
              <div className="text-6xl mb-4">😢</div>
              <p className="text-white text-lg mb-4">{currentGame.error || '游戏加载失败'}</p>
              <button
                onClick={handleReload}
                className="px-6 py-3 bg-white text-red-900 rounded-xl font-medium hover:bg-gray-100 transition-colors"
              >
                重试
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

