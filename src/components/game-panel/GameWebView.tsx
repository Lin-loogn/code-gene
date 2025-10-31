/**
 * 游戏WebView组件
 * 单一职责：封装iframe元素，提供游戏显示功能
 */
import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { GAME_SERVER_CONFIG } from '@/utils/constants';

interface GameWebViewProps {
  /** WebView宽度 */
  width: number;
  /** WebView高度 */
  height: number;
  /** 是否显示加载状态 */
  showLoadingState?: boolean;
  /** 额外的CSS类名 */
  className?: string;
  /** WebView标题 */
  title?: string;
  /** 游戏服务器URL（可选，默认使用GAME_SERVER_CONFIG） */
  serverUrl?: string;
}

export interface GameWebViewRef {
  reload: () => void;
}

export const GameWebView = forwardRef<GameWebViewRef, GameWebViewProps>(({
  width,
  height,
  showLoadingState = true,
  className = '',
  title = 'Game WebView',
  serverUrl
}, ref) => {
  const { currentGame, updateGameStatus } = useGameStore();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isGameFocused, setIsGameFocused] = useState(false);

  // 获取游戏URL
  const getGameUrl = () => {
    // 如果传入了serverUrl，使用传入的URL
    if (serverUrl) {
      return serverUrl;
    }
    // 如果有当前游戏，构建游戏URL
    if (currentGame?.config?.id) {
      return `${GAME_SERVER_CONFIG.BASE_URL}/game/${currentGame.config.id}`;
    }
    // 使用配置的游戏服务器URL
    return GAME_SERVER_CONFIG.BASE_URL;
  };

  // 加载游戏到iframe
  useEffect(() => {
    if (iframeRef.current) {
      setIsLoading(true);
      setError(null);
      updateGameStatus('loading');

      const gameUrl = getGameUrl();
      // 加载游戏URL
      
      iframeRef.current.src = gameUrl;

      // 设置加载完成处理
      const handleLoad = () => {
        setIsLoading(false);
        updateGameStatus('running');
        // 游戏加载成功
      };

      // 设置错误处理
      const handleError = () => {
        // 游戏加载失败
        setError('游戏加载失败，请确保游戏服务器正在运行');
        updateGameStatus('error', '游戏加载失败');
        setIsLoading(false);
      };

      iframeRef.current.addEventListener('load', handleLoad);
      iframeRef.current.addEventListener('error', handleError);

      // 清理事件监听器
      return () => {
        if (iframeRef.current) {
          iframeRef.current.removeEventListener('load', handleLoad);
          iframeRef.current.removeEventListener('error', handleError);
        }
      };
    }
  }, [currentGame?.config?.id]);

  // 重新加载游戏
  const handleReload = () => {
    if (iframeRef.current) {
      setIsLoading(true);
      setError(null);
      updateGameStatus('loading');
      iframeRef.current.src = iframeRef.current.src; // 触发重新加载
    }
  };

  // 暴露重新加载方法给父组件
  useImperativeHandle(ref, () => ({
    reload: handleReload
  }));

  // 监听全局重新加载事件
  useEffect(() => {
    const handleGameReload = () => {
      console.log('[GameWebView] 接收到全局重新加载事件');
      handleReload();
    };
    
    window.addEventListener('game-reload' as any, handleGameReload);
    return () => {
      window.removeEventListener('game-reload' as any, handleGameReload);
    };
  }, []);

  // 监听聚焦状态变化
  useEffect(() => {
    const handlePanelFocus = (event: CustomEvent<{ panel: 'chat' | 'game' }>) => {
      setIsGameFocused(event.detail.panel === 'game');
    };
    
    window.addEventListener('dev-panel-focus' as any, handlePanelFocus);
    return () => {
      window.removeEventListener('dev-panel-focus' as any, handlePanelFocus);
    };
  }, []);

  return (
    <div
      className={cn(
        "relative bg-black overflow-hidden outline outline-[4px] outline-black/50",
        className
      )}
      style={{
        width: `${width}px`,
        height: `${height}px`
      }}
    >
      {/* 透明覆盖层 - 只在未聚焦时显示，让点击事件能够冒泡到父容器 */}
      {!isGameFocused && (
        <div 
          className="absolute inset-0 z-20 pointer-events-auto"
          style={{ 
            background: 'transparent',
            cursor: 'pointer'
          }}
          onClick={(e) => {
            // 阻止默认行为，但允许事件冒泡
            e.stopPropagation();
            // 手动触发父容器的点击事件
            const parentContainer = e.currentTarget.closest('[data-panel-container]') as HTMLElement;
            if (parentContainer) {
              parentContainer.click();
            }
          }}
        />
      )}
      
      <iframe
        ref={iframeRef}
        className="w-full h-full border-0"
        title={title}
        src="about:blank" // Initial blank page
        allow="fullscreen; autoplay; encrypted-media; picture-in-picture"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
        scrolling="no"
        style={{
          overflow: 'hidden',
          pointerEvents: isGameFocused ? 'auto' : 'none' // 聚焦时启用iframe的鼠标事件
        }}
      />

      {/* 加载状态遮罩 */}
      {(showLoadingState && isLoading) && (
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
      {(showLoadingState && error) && (
        <div className="absolute inset-0 bg-gradient-to-br from-orange-100/98 to-red-100/98 flex flex-col items-center justify-center p-8">
          <div className="bg-white px-10 py-8 shadow-2xl border-4 border-orange-300 text-center max-w-md">
            <div className="text-8xl mb-6 animate-bounce">😢</div>
            <p className="text-3xl font-bold text-gray-800 mb-4 font-kids">哎呀，魔法失效了～</p>
            <p className="text-lg text-gray-600 mb-4">{error || '游戏暂时无法启动'}</p>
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
  );
});
