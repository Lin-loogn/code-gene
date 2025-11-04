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
  const getThumbnailColor = (gameId: number) => {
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
    // 使用数字ID直接计算索引
    const index = gameId % colors.length;
    return colors[index];
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-100 hover:border-cyan-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
      {/* 游戏简略图 - 16:9 比例 */}
      <div className="relative aspect-video w-full overflow-hidden">
        <div className={`w-full h-full ${getThumbnailColor(game.id)} flex items-center justify-center`}>
          {/* 游戏图标或预览 */}
          <div className="text-6xl text-white opacity-80">
            🎮
          </div>
        </div>
        
        {/* 游戏类型标识 */}
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 text-xs font-bold rounded-full ${
            game.type === 'my' 
              ? 'bg-green-500 text-white' 
              : 'bg-blue-500 text-white'
          }`}>
            {game.type === 'my' ? '我的' : '系统'}
          </span>
        </div>
      </div>

      {/* 游戏信息 */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-dark mb-2 truncate">
          {game.name}
        </h3>
        
        {/* 操作按钮 */}
        <div className="grid grid-cols-4 gap-2">
          {/* 游玩按钮 */}
          <button
            onClick={() => onPlay(game)}
            className="flex flex-col items-center justify-center py-2 px-1 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors duration-200 group"
            title="游玩"
          >
            <Play className="w-4 h-4 mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-medium">游玩</span>
          </button>

          {/* 编辑按钮 */}
          <button
            onClick={() => onEdit(game)}
            className="flex flex-col items-center justify-center py-2 px-1 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 group"
            title="编辑"
          >
            <Edit3 className="w-4 h-4 mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-medium">编辑</span>
          </button>

          {/* 分享按钮 */}
          <button
            onClick={() => onShare(game)}
            className="flex flex-col items-center justify-center py-2 px-1 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors duration-200 group"
            title="分享"
          >
            <Share2 className="w-4 h-4 mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-medium">分享</span>
          </button>

          {/* 删除按钮 */}
          <button
            onClick={() => onDelete(game)}
            className="flex flex-col items-center justify-center py-2 px-1 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200 group"
            title="删除"
          >
            <Trash2 className="w-4 h-4 mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-medium">删除</span>
          </button>
        </div>
      </div>
    </div>
  );
};
