import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GameDisplay } from './GameDisplay.tsx';
import { GameAssets } from './GameAssets.tsx';
import { useUIStore } from '@/store/useUIStore';
import { TABS } from '@/utils/constants';
import { cn } from '@/utils/helpers';
import * as Icons from 'lucide-react';
import { RefreshCw, Play } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { reloadGame } from '@/services/gameRunner';

export const GamePanel: React.FC = () => {
  const navigate = useNavigate();
  const { activeTab, setActiveTab } = useUIStore();
  const { currentGame, updateGameStatus, setCurrentGame, addToHistory } = useGameStore();
  
  // 运行游戏 - 跳转到游戏游玩页面
  const handlePlay = () => {
    if (currentGame && currentGame.config) {
      // 如果有当前游戏，直接运行
      navigate(`/play/${currentGame.config.id}`);
    } else {
      // 如果没有当前游戏，创建一个默认的测试游戏
      const defaultGame = {
        id: 'demo-game-' + Date.now(),
        title: '演示游戏',
        description: '这是一个演示游戏，用于测试游戏运行功能',
        code: `
          // 演示游戏代码
          const canvas = document.getElementById('gameCanvas');
          const ctx = canvas.getContext('2d');
          
          canvas.width = 800;
          canvas.height = 600;
          
          // 显示欢迎信息
          ctx.fillStyle = '#4A90E2';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          
          ctx.fillStyle = 'white';
          ctx.font = 'bold 48px Arial';
          ctx.textAlign = 'center';
          ctx.fillText('欢迎来到游戏世界！', canvas.width/2, canvas.height/2 - 50);
          
          ctx.font = '24px Arial';
          ctx.fillText('请先创建你的游戏，然后点击运行', canvas.width/2, canvas.height/2 + 20);
          ctx.fillText('💡 在左侧聊天框描述你想要的游戏', canvas.width/2, canvas.height/2 + 60);
        `,
        created: new Date().toISOString(),
        updated: new Date().toISOString(),
      };
      
      setCurrentGame(defaultGame);
      addToHistory(defaultGame);
      navigate(`/play/${defaultGame.id}`);
    }
  };
  
  // 重新加载游戏
  const handleReload = () => {
    const iframe = document.querySelector('iframe[title="Game Display"]') as HTMLIFrameElement;
    if (iframe && currentGame) {
      updateGameStatus('loading');
      reloadGame(iframe);
      
      setTimeout(() => {
        updateGameStatus('running');
      }, 1000);
    }
  };
  
  return (
    <div className="flex flex-col h-full bg-white rounded-[28px] shadow-2xl border-[6px] border-sky-300 overflow-hidden">
      {/* 统一头部 - 童趣游戏控制台风格 */}
      <div className="flex-shrink-0 bg-gradient-to-br from-sky-400 via-blue-400 to-cyan-400 text-white p-5 flex justify-between items-center border-b-4 border-sky-500 shadow-lg relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-2 right-10 w-8 h-8 bg-white rounded-full animate-pulse"></div>
          <div className="absolute bottom-3 left-8 w-6 h-6 bg-white rounded-full animate-bounce"></div>
        </div>
        
        {/* 左侧：游戏信息和Tab切换 */}
        <div className="flex items-center gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl animate-bounce-subtle border-2 border-white/50">
              <span className="text-3xl">🎮</span>
            </div>
            <div>
              <h2 className="text-xl font-bold drop-shadow-lg font-kids">
                {currentGame?.config.title || "游戏创作工坊"}
              </h2>
              <p className="text-sm text-white/95 font-medium">
                {currentGame ? "🎯 游戏运行中..." : "✨ 准备创造魔法..."}
              </p>
            </div>
          </div>
          
          {/* Tab按钮组 - 紧凑设计 */}
          <div className="flex items-center gap-1 ml-4 bg-white/15 rounded-full p-1.5 backdrop-blur-sm border-2 border-white/20">
            {TABS.map((tab) => {
              const Icon = (Icons as any)[tab.icon];
              const isActive = activeTab === tab.key;
              
              return (
                <button
                  key={tab.key}
                  onClick={() => !tab.disabled && setActiveTab(tab.key)}
                  disabled={tab.disabled}
                  className={cn(
                    'px-4 py-2.5 rounded-full font-bold text-sm transition-all duration-300 flex items-center gap-2',
                    isActive && 'bg-white text-sky-600 shadow-lg scale-105',
                    !isActive && !tab.disabled && 'text-white/90 hover:bg-white/20 hover:scale-105',
                    tab.disabled && 'text-white/30 cursor-not-allowed'
                  )}
                >
                  {Icon && <Icon className="w-5 h-5" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        
        {/* 右侧：操作按钮 */}
        <div className="flex gap-3 relative z-10">
          <button 
            onClick={handlePlay}
            className="bg-white text-sky-600 hover:bg-white/90 font-bold px-5 py-2.5 rounded-full transition-all shadow-xl flex items-center gap-2 text-base transform hover:scale-110 border-2 border-white/50"
            title={!currentGame ? '点击体验演示游戏' : '运行当前游戏'}
          >
            <Play className="w-5 h-5" /> 
            <span>▶️ {currentGame ? '运行' : '体验'}</span>
          </button>
          <button 
            onClick={handleReload}
            className="bg-gradient-to-br from-orange-400 via-orange-500 to-red-400 hover:from-orange-500 hover:to-red-500 text-white font-bold px-5 py-2.5 rounded-full transition-all shadow-xl flex items-center gap-2 text-base transform hover:scale-110 border-2 border-white"
          >
            <RefreshCw className="w-5 h-5" /> 
            <span>🔄 重启</span>
          </button>
        </div>
      </div>
      
      {/* Tab内容 - 游戏展示区 */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'game' && <GameDisplay showHeader={false} />}
        {activeTab === 'assets' && <GameAssets />}
        {activeTab === 'code' && (
          <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-sky-50 via-blue-50 to-orange-50">
            <div className="text-8xl mb-6 animate-bounce">🚧</div>
            <div className="bg-white rounded-3xl px-8 py-6 shadow-xl border-4 border-sky-200">
              <p className="text-3xl font-bold text-sky-600 mb-3 font-kids">代码查看功能</p>
              <p className="text-xl text-gray-600">小工程师们，这个功能正在努力建设中...</p>
              <p className="text-lg text-orange-500 mt-2 font-medium">✨ 敬请期待 ✨</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

