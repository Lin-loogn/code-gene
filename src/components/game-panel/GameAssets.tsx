/**
 * 游戏素材组件
 * 单一职责：展示和管理游戏素材
 */
import React, { useEffect, useState } from 'react';
import { AssetInfo } from '@/types/api';
import { gameApi } from '@/services/api';
import { formatFileSize } from '@/utils/helpers';
import { useGameStore } from '@/store/useGameStore';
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
  const { currentGame } = useGameStore();
  const [assets, setAssets] = useState<AssetInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // 加载素材列表
  useEffect(() => {
    if (currentGame?.config?.id) {
      loadAssets();
    }
  }, [currentGame?.config?.id]);
  
  const loadAssets = async () => {
    if (!currentGame?.config?.id) {
      setError('没有选择游戏');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      // 将字符串ID转换为数字（如果API需要数字类型的gameId）
      const gameId = parseInt(currentGame.config.id, 10);
      if (isNaN(gameId)) {
        throw new Error('无效的游戏ID');
      }
      
      const response = await gameApi.getGameAssets(gameId);
      if (response.success && response.data) {
        setAssets(response.data.assets || []);
      } else {
        throw new Error(response.msg || '加载素材失败');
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
      <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
        <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-2xl mb-6 animate-bounce">
          <span className="text-6xl">📦</span>
        </div>
        <Loader2 className="w-12 h-12 text-purple-500 animate-spin mb-4" />
        <p className="text-purple-600 font-bold text-xl font-kids">正在加载宝箱...</p>
        <p className="text-gray-500 text-sm mt-2">✨ 马上就好 ✨</p>
      </div>
    );
  }
  
  // 错误状态
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
        <div className="text-8xl mb-6 animate-bounce">😢</div>
        <div className="bg-white rounded-3xl px-10 py-8 shadow-2xl border-4 border-orange-300 text-center">
          <p className="text-2xl font-bold text-gray-800 mb-4 font-kids">哎呀，宝箱打不开了</p>
          <p className="text-gray-600 mb-6 text-lg">{error}</p>
          <button
            onClick={loadAssets}
            className="px-8 py-4 bg-gradient-to-br from-orange-400 to-red-400 text-white font-bold rounded-2xl hover:from-orange-500 hover:to-red-500 transition-all shadow-xl transform hover:scale-110 border-3 border-white/50"
          >
            🔄 再试一次
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
      {/* 操作栏 */}
      <div className="flex-shrink-0 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-2xl">📦</span>
          </div>
          <div>
            <p className="text-lg font-bold text-gray-800">素材宝箱</p>
            <p className="text-sm text-purple-600 font-medium">共 {assets.length} 个宝藏</p>
          </div>
        </div>
        
        {/* 上传按钮（预留） */}
        <button
          className="flex items-center gap-2 px-5 py-3 bg-white border-2 border-purple-300 text-purple-600 font-bold rounded-2xl transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:bg-purple-50 shadow-lg hover:scale-105"
          disabled
          title="功能开发中"
        >
          <Upload className="w-5 h-5" />
          <span className="text-sm">上传素材</span>
        </button>
      </div>
      
      {/* 素材网格 */}
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        {assets.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="text-8xl mb-6 animate-bounce">🎁</div>
            <div className="bg-white rounded-3xl px-10 py-8 shadow-xl border-4 border-purple-200 text-center">
              <p className="text-3xl font-bold text-purple-600 mb-3 font-kids">宝箱是空的</p>
              <p className="text-xl text-gray-600">上传素材后会在这里显示哦～</p>
              <p className="text-lg text-orange-500 mt-4 font-medium">✨ 快来添加你的宝藏吧 ✨</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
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
const AssetCard: React.FC<{ asset: AssetInfo }> = ({ asset }) => {
  const Icon = AssetIconMap[asset.type] || Package;
  
  return (
    <div className="bg-white rounded-3xl border-3 border-purple-200 overflow-hidden hover:border-purple-400 hover:shadow-2xl transition-all group cursor-pointer transform hover:-translate-y-2 hover:scale-105">
      {/* 缩略图 */}
      <div className="relative aspect-square bg-gradient-to-br from-purple-100 via-pink-100 to-rose-100 flex items-center justify-center overflow-hidden">
        {asset.thumbnail ? (
          <img
            src={asset.thumbnail}
            alt={asset.name}
            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <Icon className="w-14 h-14 text-purple-400" />
        )}
        
        {/* 类型标签 */}
        <div className="absolute top-3 right-3 px-3 py-1.5 bg-gradient-to-br from-purple-400 to-pink-400 text-white text-xs rounded-full font-bold shadow-xl border-2 border-white">
          {asset.type}
        </div>
        
        {/* 装饰小星星 */}
        <div className="absolute top-3 left-3 text-xl opacity-0 group-hover:opacity-100 transition-opacity">
          ✨
        </div>
      </div>
      
      {/* 信息 */}
      <div className="p-4 border-t-3 border-purple-100 bg-gradient-to-br from-white to-purple-50">
        <p className="font-bold text-base text-gray-800 truncate mb-2" title={asset.name}>
          {asset.name}
        </p>
        
        <div className="flex items-center justify-between">
          {asset.size && (
            <p className="text-xs text-gray-600 font-medium bg-gray-100 px-2 py-1 rounded-full">
              {formatFileSize(asset.size)}
            </p>
          )}
          
          {/* 尺寸信息 */}
          {(asset.width || asset.height) && (
            <p className="text-xs text-purple-600 font-bold bg-purple-100 px-2 py-1 rounded-full">
              {asset.width} × {asset.height}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

