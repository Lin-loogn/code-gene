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
      <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-blue-50 via-cyan-50 to-indigo-50">
        <Loader2 className="w-16 h-16 text-primary animate-spin mb-4" />
        <p className="text-primary font-medium text-lg">加载素材中...</p>
      </div>
    );
  }
  
  // 错误状态
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-blue-50 via-cyan-50 to-indigo-50">
        <div className="text-6xl mb-4">😢</div>
        <p className="text-gray-600 mb-6 text-lg">{error}</p>
        <button
          onClick={loadAssets}
          className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-full hover:shadow-xl transition-all transform hover:-translate-y-1"
        >
          重试
        </button>
      </div>
    );
  }
  
  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-blue-50 via-cyan-50 to-indigo-50">
      {/* 操作栏 */}
      <div className="flex-shrink-0 px-6 py-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-primary/70 font-medium">共 {assets.length} 个素材</p>
        </div>
        
        {/* 上传按钮（预留） */}
        <button
          className="flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-primary/30 text-primary font-bold rounded-full transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary/5 shadow-md"
          disabled
          title="功能开发中"
        >
          <Upload className="w-4 h-4" />
          <span className="text-sm">上传素材</span>
        </button>
      </div>
      
      {/* 素材网格 */}
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        {assets.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <Package className="w-20 h-20 mb-4 text-primary/30" />
            <p className="text-lg font-medium text-gray-500">暂无素材</p>
            <p className="text-sm text-gray-400 mt-2">上传素材后会在这里显示</p>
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
    <div className="bg-white rounded-2xl border-3 border-primary/20 overflow-hidden hover:border-primary hover:shadow-xl transition-all group cursor-pointer transform hover:-translate-y-1">
      {/* 缩略图 */}
      <div className="relative aspect-square bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center overflow-hidden">
        {asset.thumbnail ? (
          <img
            src={asset.thumbnail}
            alt={asset.name}
            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <Icon className="w-14 h-14 text-primary/40" />
        )}
        
        {/* 类型标签 */}
        <div className="absolute top-2 right-2 px-3 py-1 bg-gradient-to-r from-primary to-secondary text-white text-xs rounded-full font-bold shadow-lg">
          {asset.type}
        </div>
      </div>
      
      {/* 信息 */}
      <div className="p-4 border-t-2 border-primary/10 bg-white">
        <p className="font-bold text-sm text-gray-800 truncate" title={asset.name}>
          {asset.name}
        </p>
        
        <div className="flex items-center justify-between mt-2">
          {asset.size && (
            <p className="text-xs text-gray-500 font-medium">
              {formatFileSize(asset.size)}
            </p>
          )}
          
          {/* 元数据 */}
          {asset.metadata && (asset.metadata.width || asset.metadata.height) && (
            <p className="text-xs text-primary/70 font-medium">
              {asset.metadata.width} × {asset.metadata.height}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

