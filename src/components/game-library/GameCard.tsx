/**
 * 游戏卡片组件
 * 单一职责：展示单个游戏的信息和操作按钮
 */
import React from 'react';
import { GameLibraryItem } from '@/types';
import { Play, Edit3, Share2, Trash2 } from 'lucide-react';

interface GameCardProps {
  game: GameLibraryItem;
  onPlay: (game: GameLibraryItem) => void;
  onEdit: (game: GameLibraryItem) => void;
  onShare: (game: GameLibraryItem) => void;
  onDelete: (game: GameLibraryItem) => void;
}

export const GameCard: React.FC<GameCardProps> = ({
  game,
  onPlay,
  onEdit,
  onShare,
  onDelete
}) => {
  // 生成游戏简略图的背景色
  const getThumbnailColor = (gameId: string) => {
    const colors = [
      'bg-gradient-to-br from-pink-400 to-purple-500',
      'bg-gradient-to-br from-blue-400 to-cyan-500',
      'bg-gradient-to-br from-green-400 to-emerald-500',
      'bg-gradient-to-br from-yellow-400 to-orange-500',
      'bg-gradient-to-br from-red-400 to-pink-500',
      'bg-gradient-to-br from-indigo-400 to-purple-500',
      'bg-gradient-to-br from-teal-400 to-blue-500',
      'bg-gradient-to-br from-amber-400 to-yellow-500',
    ];
    const index = gameId.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-md border border-gray-200/50 hover:border-cyan-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group">
      {/* 游戏简略图 - 4:3 比例，更紧凑 */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <div className={`w-full h-full ${getThumbnailColor(game.id)} flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}>
          {/* 游戏图标或预览 */}
          <div className="text-5xl text-white opacity-90 drop-shadow-lg">
            🎮
          </div>
        </div>
        
        {/* 游戏类型标识 */}
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 text-xs font-bold rounded-full shadow-lg backdrop-blur-sm ${
            game.type === 'my' 
              ? 'bg-green-500/90 text-white' 
              : 'bg-blue-500/90 text-white'
          }`}>
            {game.type === 'my' ? '我的' : '系统'}
          </span>
        </div>
      </div>

      {/* 游戏信息 */}
      <div className="p-3">
        <h3 className="text-base font-bold text-dark mb-3 truncate">
          {game.name}
        </h3>
        
        {/* 操作按钮 - 更紧凑 */}
        <div className="grid grid-cols-4 gap-1.5">
          {/* 游玩按钮 */}
          <button
            onClick={() => onPlay(game)}
            className="flex flex-col items-center justify-center py-1.5 px-1 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-all duration-200 group/btn"
            title="游玩"
          >
            <Play className="w-3.5 h-3.5 mb-0.5 group-hover/btn:scale-110 transition-transform" />
            <span className="text-[10px] font-medium">游玩</span>
          </button>

          {/* 编辑按钮 */}
          <button
            onClick={() => onEdit(game)}
            className="flex flex-col items-center justify-center py-1.5 px-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-all duration-200 group/btn"
            title="编辑"
          >
            <Edit3 className="w-3.5 h-3.5 mb-0.5 group-hover/btn:scale-110 transition-transform" />
            <span className="text-[10px] font-medium">编辑</span>
          </button>

          {/* 分享按钮 */}
          <button
            onClick={() => onShare(game)}
            className="flex flex-col items-center justify-center py-1.5 px-1 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-all duration-200 group/btn"
            title="分享"
          >
            <Share2 className="w-3.5 h-3.5 mb-0.5 group-hover/btn:scale-110 transition-transform" />
            <span className="text-[10px] font-medium">分享</span>
          </button>

          {/* 删除按钮 */}
          <button
            onClick={() => onDelete(game)}
            className="flex flex-col items-center justify-center py-1.5 px-1 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all duration-200 group/btn"
            title="删除"
          >
            <Trash2 className="w-3.5 h-3.5 mb-0.5 group-hover/btn:scale-110 transition-transform" />
            <span className="text-[10px] font-medium">删除</span>
          </button>
        </div>
      </div>
    </div>
  );
};
