/**
 * 游戏素材组件
 * 单一职责：展示和管理游戏素材
 */
import React, { useEffect, useState } from 'react';
import { GameAsset } from '@/types';
import { gameApi } from '@/services/api';
import { formatFileSize } from '@/utils/helpers';
import { Image, Music, Package, Loader2, Upload } from 'lucide-react';

// 素材类型图标映射
const AssetIconMap = {
  image: Image,
  audio: Music,
  sprite: Package,
  tilemap: Package,
  other: Package,
};

export const GameAssets: React.FC = () => {
  const [assets, setAssets] = useState<GameAsset[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // 加载素材列表
  useEffect(() => {
    loadAssets();
  }, []);
  
  const loadAssets = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await gameApi.getAssets();
      if (response.success && response.data) {
        setAssets(response.data);
      } else {
        throw new Error(response.error || '加载素材失败');
      }
    } catch (err) {
      console.error('Load assets error:', err);
      setError(err instanceof Error ? err.message : '加载素材失败');
    } finally {
      setLoading(false);
    }
  };
  
  // 加载状态
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <Loader2 className="w-12 h-12 text-primary-400 animate-spin mb-4" />
        <p className="text-gray-500">加载素材中...</p>
      </div>
    );
  }
  
  // 错误状态
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <div className="text-6xl mb-4">😢</div>
        <p className="text-gray-500 mb-4">{error}</p>
        <button
          onClick={loadAssets}
          className="px-6 py-3 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors"
        >
          重试
        </button>
      </div>
    );
  }
  
  return (
    <div className="h-full flex flex-col bg-white rounded-2xl shadow-card">
      {/* 头部 - 蓝色渐变 */}
      <div className="flex-shrink-0 bg-gradient-to-r from-primary-500 to-accent-500 px-6 py-4 rounded-t-2xl">
        <div className="flex items-center justify-between">
          <div className="text-white">
            <h3 className="text-lg font-bold">游戏素材库</h3>
            <p className="text-sm text-white/90">共 {assets.length} 个素材</p>
          </div>
          
          {/* 上传按钮（预留） */}
          <button
            className="flex items-center gap-2 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-xl transition-all disabled:opacity-40"
            disabled
            title="功能开发中"
          >
            <Upload className="w-4 h-4" />
            <span className="text-sm">上传素材</span>
          </button>
        </div>
      </div>
      
      {/* 素材网格 */}
      <div className="flex-1 overflow-y-auto p-6 bg-neutral-50 rounded-b-2xl">
        {assets.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-neutral-400">
            <Package className="w-16 h-16 mb-4" />
            <p>暂无素材</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {assets.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// 素材卡片组件
const AssetCard: React.FC<{ asset: GameAsset }> = ({ asset }) => {
  const Icon = AssetIconMap[asset.type] || Package;
  
  return (
    <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden hover:border-primary-400 hover:shadow-card transition-all group cursor-pointer">
      {/* 缩略图 */}
      <div className="relative aspect-square bg-neutral-100 flex items-center justify-center overflow-hidden">
        {asset.thumbnail ? (
          <img
            src={asset.thumbnail}
            alt={asset.name}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform"
          />
        ) : (
          <Icon className="w-12 h-12 text-neutral-400" />
        )}
        
        {/* 类型标签 */}
        <div className="absolute top-2 right-2 px-2 py-1 bg-primary-500 text-white text-xs rounded-lg font-medium">
          {asset.type}
        </div>
      </div>
      
      {/* 信息 */}
      <div className="p-3 border-t border-neutral-100">
        <p className="font-medium text-sm text-neutral-800 truncate" title={asset.name}>
          {asset.name}
        </p>
        
        {asset.size && (
          <p className="text-xs text-neutral-500 mt-1">
            {formatFileSize(asset.size)}
          </p>
        )}
        
        {/* 元数据 */}
        {asset.metadata && (asset.metadata.width || asset.metadata.height) && (
          <p className="text-xs text-neutral-400 mt-1">
            {asset.metadata.width} × {asset.metadata.height}
          </p>
        )}
      </div>
    </div>
  );
};

