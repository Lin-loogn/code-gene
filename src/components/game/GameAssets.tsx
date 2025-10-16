/**
 * 游戏素材组件
 * 单一职责：展示和管理游戏素材
 */
import React, { useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { GameAsset, AssetType } from '@/types';
import * as Icons from 'lucide-react';

export const GameAssets: React.FC = () => {
  const { currentGame } = useGameStore();
  const [selectedType, setSelectedType] = useState<AssetType | 'all'>('all');

  // 模拟素材数据（未来会从API获取）
  const mockAssets: GameAsset[] = [
    {
      id: '1',
      name: 'player.png',
      type: 'sprite',
      url: '/assets/player.png',
      thumbnail: '/assets/player_thumb.png',
      size: 2048,
      metadata: { width: 32, height: 32 }
    },
    {
      id: '2',
      name: 'background.png',
      type: 'image',
      url: '/assets/bg.png',
      thumbnail: '/assets/bg_thumb.png',
      size: 10240,
      metadata: { width: 800, height: 600 }
    },
    {
      id: '3',
      name: 'jump.mp3',
      type: 'audio',
      url: '/assets/jump.mp3',
      size: 5120,
      metadata: { duration: 1.5 }
    }
  ];

  // 素材类型过滤器配置
  const assetTypeFilters = [
    { key: 'all' as const, label: '全部', icon: 'Layers' },
    { key: 'sprite' as const, label: '精灵', icon: 'User' },
    { key: 'image' as const, label: '图片', icon: 'Image' },
    { key: 'audio' as const, label: '音频', icon: 'Music' },
    { key: 'tilemap' as const, label: '瓦片', icon: 'Grid3x3' },
    { key: 'other' as const, label: '其他', icon: 'FileText' },
  ];

  // 过滤素材
  const filteredAssets = selectedType === 'all' 
    ? mockAssets 
    : mockAssets.filter(asset => asset.type === selectedType);

  // 格式化文件大小
  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  // 获取素材图标
  const getAssetIcon = (type: AssetType) => {
    const iconMap: Record<AssetType, keyof typeof Icons> = {
      sprite: 'User',
      image: 'Image',
      audio: 'Music',
      tilemap: 'Grid3x3',
      other: 'FileText'
    };
    return iconMap[type] || 'FileText';
  };

  // 空状态
  if (!currentGame) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-white rounded-3xl shadow-xl border-4 border-secondary">
        <div className="text-8xl mb-4">📦</div>
        <h3 className="text-2xl font-bold text-dark mb-2">暂无游戏素材</h3>
        <p className="text-gray-500">先创建一个游戏吧！</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl shadow-xl border-4 border-secondary overflow-hidden">
      {/* 头部 */}
      <div className="flex-shrink-0 bg-primary text-white px-6 py-4 border-b-4 border-secondary">
        <h3 className="text-lg font-bold">游戏素材库</h3>
        <p className="text-sm text-white/90 mt-1">管理你的游戏资源</p>
      </div>

      {/* 素材类型过滤器 */}
      <div className="flex-shrink-0 px-6 py-4 border-b-2 border-gray-200">
        <div className="flex flex-wrap gap-2">
          {assetTypeFilters.map((filter) => {
            const Icon = (Icons as any)[filter.icon];
            const isActive = selectedType === filter.key;
            
            return (
              <button
                key={filter.key}
                onClick={() => setSelectedType(filter.key)}
                className={`
                  px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200
                  flex items-center gap-1.5
                  ${isActive 
                    ? 'bg-primary text-white shadow-md' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }
                `}
              >
                {Icon && <Icon className="w-3.5 h-3.5" />}
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 素材列表 */}
      <div className="flex-1 overflow-y-auto p-6">
        {filteredAssets.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <Icons.FolderOpen className="w-16 h-16 mb-3" />
            <p className="text-lg font-medium">暂无{selectedType !== 'all' && '该类型'}素材</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAssets.map((asset) => {
              const IconComponent = (Icons as any)[getAssetIcon(asset.type)];
              
              return (
                <div
                  key={asset.id}
                  className="bg-gray-50 rounded-xl border-2 border-gray-200 p-4 hover:border-primary hover:shadow-md transition-all duration-200 cursor-pointer"
                >
                  {/* 素材预览 */}
                  <div className="aspect-square bg-gray-200 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
                    {asset.thumbnail ? (
                      <img 
                        src={asset.thumbnail} 
                        alt={asset.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // 图片加载失败时显示图标
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement!.innerHTML = `
                            <div class="text-gray-400">
                              ${IconComponent ? '<svg>...</svg>' : '📄'}
                            </div>
                          `;
                        }}
                      />
                    ) : (
                      <IconComponent className="w-12 h-12 text-gray-400" />
                    )}
                  </div>

                  {/* 素材信息 */}
                  <div className="space-y-1">
                    <h4 className="font-medium text-dark text-sm truncate" title={asset.name}>
                      {asset.name}
                    </h4>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span className="capitalize">{asset.type}</span>
                      {asset.size && <span>{formatSize(asset.size)}</span>}
                    </div>
                    {asset.metadata && (asset.metadata.width || asset.metadata.duration) && (
                      <div className="text-xs text-gray-400">
                        {asset.metadata.width && asset.metadata.height && (
                          <span>{asset.metadata.width}×{asset.metadata.height}</span>
                        )}
                        {asset.metadata.duration && (
                          <span>{asset.metadata.duration}s</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 底部操作栏（预留） */}
      <div className="flex-shrink-0 px-6 py-4 border-t-2 border-gray-200 bg-gray-50">
        <button
          disabled
          className="w-full py-2 bg-gray-300 text-gray-500 rounded-full font-medium cursor-not-allowed"
        >
          <Icons.Upload className="inline-block w-4 h-4 mr-2" />
          上传素材（即将推出）
        </button>
      </div>
    </div>
  );
};

