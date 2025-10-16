/**
 * 游戏显示组件
 * 单一职责：负责游戏的运行和展示
 */
import React, { useEffect, useRef } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { loadGameInIframe, setupGameErrorHandler, clearGame } from '@/services/gameRunner';

export const GameDisplay: React.FC = () => {
  const { currentGame, updateGameStatus } = useGameStore();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!currentGame || !iframeRef.current) {
      return;
    }

    const iframe = iframeRef.current;

    // 设置错误处理
    setupGameErrorHandler(iframe, (error) => {
      updateGameStatus('error', error);
    });

    // 加载游戏
    try {
      updateGameStatus('loading');
      loadGameInIframe(iframe, currentGame.config.code);
      
      // 游戏加载完成
      iframe.onload = () => {
        // 延迟一点更新状态，确保游戏完全初始化
        setTimeout(() => {
          updateGameStatus('running');
        }, 500);
      };
    } catch (error) {
      console.error('游戏加载失败:', error);
      updateGameStatus('error', error instanceof Error ? error.message : '未知错误');
    }

    // 清理函数
    return () => {
      if (iframe) {
        clearGame(iframe);
      }
    };
  }, [currentGame?.config.id]);

  // 空状态
  if (!currentGame) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-white rounded-3xl shadow-xl border-4 border-secondary">
        <div className="text-8xl mb-4">🎮</div>
        <h3 className="text-2xl font-bold text-dark mb-2">还没有游戏哦</h3>
        <p className="text-gray-500">在左边聊天框告诉AI你想做什么游戏吧！</p>
      </div>
    );
  }

  // 加载状态
  if (currentGame.status === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-white rounded-3xl shadow-xl border-4 border-secondary">
        <div className="text-6xl mb-4 animate-bounce">⚡</div>
        <h3 className="text-xl font-bold text-dark mb-2">游戏正在加载中...</h3>
        <div className="flex gap-2 mt-4">
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    );
  }

  // 错误状态
  if (currentGame.status === 'error') {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-white rounded-3xl shadow-xl border-4 border-secondary p-8">
        <div className="text-6xl mb-4">😢</div>
        <h3 className="text-xl font-bold text-dark mb-2">游戏运行出错了</h3>
        <p className="text-gray-500 text-center max-w-md mb-4">
          {currentGame.error || '未知错误'}
        </p>
        <button
          onClick={() => updateGameStatus('idle')}
          className="px-6 py-2 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition-colors"
        >
          返回
        </button>
      </div>
    );
  }

  // 游戏运行状态
  return (
    <div className="flex flex-col h-full">
      {/* 游戏标题栏 */}
      <div className="bg-white rounded-t-3xl border-4 border-b-0 border-secondary px-6 py-4">
        <h3 className="text-lg font-bold text-dark">{currentGame.config.title}</h3>
        {currentGame.config.description && (
          <p className="text-sm text-gray-600 mt-1">{currentGame.config.description}</p>
        )}
      </div>

      {/* 游戏容器 - 使用 iframe */}
      <div className="flex-1 bg-gray-900 rounded-b-3xl border-4 border-t-0 border-secondary overflow-hidden">
        <iframe
          ref={iframeRef}
          className="w-full h-full border-0"
          title={currentGame.config.title}
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </div>
  );
};

