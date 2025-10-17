/**
 * 游戏库展示容器组件
 * 单一职责：展示游戏列表，处理滚动和布局
 */
import React, { useRef, useEffect, useCallback } from 'react';
import { GameLibraryItem } from '@/types';
import { GameCard } from './GameCard';
import bg02Image from '@/assets/images/bg02.jpg';
import bg03Image from '@/assets/images/bg03.jpg';

interface GameLibraryProps {
  games: GameLibraryItem[];
  onPlay: (game: GameLibraryItem) => void;
  onEdit: (game: GameLibraryItem) => void;
  onShare: (game: GameLibraryItem) => void;
  onDelete: (game: GameLibraryItem) => void;
  scrollTop?: number;
  onScrollChange?: (scrollTop: number) => void;
  gameType?: 'my' | 'system'; // 添加游戏类型参数
}

export const GameLibrary: React.FC<GameLibraryProps> = ({
  games,
  onPlay,
  onEdit,
  onShare,
  onDelete,
  scrollTop = 0,
  onScrollChange,
  gameType = 'my'
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isScrollingProgrammatically = useRef(false);
  const scrollTimeoutRef = useRef<number | null>(null);
  const lastScrollTop = useRef(0);

  // 设置滚动位置 - 只在真正需要时更新
  useEffect(() => {
    if (scrollContainerRef.current && scrollTop !== undefined && scrollTop !== lastScrollTop.current) {
      isScrollingProgrammatically.current = true;
      scrollContainerRef.current.scrollTop = scrollTop;
      lastScrollTop.current = scrollTop;
      // 使用 requestAnimationFrame 确保更流畅
      requestAnimationFrame(() => {
        isScrollingProgrammatically.current = false;
      });
    }
  }, [scrollTop]);

  // 防抖的滚动处理函数
  const handleScroll = useCallback(() => {
    if (!scrollContainerRef.current || !onScrollChange || isScrollingProgrammatically.current) {
      return;
    }

    const currentScrollTop = scrollContainerRef.current.scrollTop;
    
    // 清除之前的定时器
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    // 使用防抖，减少状态更新频率
    scrollTimeoutRef.current = setTimeout(() => {
      if (Math.abs(currentScrollTop - lastScrollTop.current) > 5) {
        onScrollChange(currentScrollTop);
        lastScrollTop.current = currentScrollTop;
      }
    }, 16); // 约60fps的频率
  }, [onScrollChange]);

  // 清理定时器
  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  // 根据游戏类型选择背景图
  const backgroundImage = gameType === 'my' ? bg02Image : bg03Image;

  return (
    <div 
      className="bg-white rounded-2xl shadow-2xl border-3 border-cyan-200 overflow-hidden h-full flex flex-col relative"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* 背景遮罩层，增加透明度 */}
      <div className="absolute inset-0 bg-white/60 backdrop-blur-sm"></div>
      {/* 容器头部 */}
      <div className="relative z-10 bg-gradient-to-r from-cyan-400/90 to-blue-400/90 text-white py-3 px-4 text-center border-b-2 border-cyan-500/80">
        <h2 className="text-lg font-bold">游戏库</h2>
        <p className="text-xs text-white/90 mt-0.5">
          共 {games.length} 个游戏
        </p>
      </div>

      {/* 游戏网格容器 */}
      <div 
        ref={scrollContainerRef}
        className="relative z-10 flex-1 overflow-y-auto p-6"
        onScroll={handleScroll}
      >
        {games.length === 0 ? (
          // 空状态
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="text-8xl mb-6">🎮</div>
            <h3 className="text-2xl font-bold text-gray-600 mb-4">
              还没有游戏呢
            </h3>
            <p className="text-gray-500 mb-6">
              快去创建你的第一个游戏吧！
            </p>
            <button className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all transform hover:-translate-y-1 shadow-lg">
              🚀 创建游戏
            </button>
          </div>
        ) : (
          // 游戏网格 - 每行3个，响应式
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                onPlay={onPlay}
                onEdit={onEdit}
                onShare={onShare}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
