import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { GameDisplay, GameDisplayRef } from './GameDisplay.tsx';
import { GameAssets } from './GameAssets.tsx';
import { useUIStore } from '@/store/useUIStore';
import { TABS } from '@/utils/constants';
import { cn } from '@/utils/helpers';
import * as Icons from 'lucide-react';
import { RotateCcw, Gamepad2 } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { useMascotAnimationStore } from '@/store/useMascotAnimationStore';
import { generateSnowflakeId } from '@shared/utils/snowflake';

export const GamePanel: React.FC = () => {
  const navigate = useNavigate();
  const { activeTab, setActiveTab } = useUIStore();
  const { currentGame, setCurrentGame, addToHistory } = useGameStore();
  const { forceSetState } = useMascotAnimationStore();
  const gameDisplayRef = useRef<GameDisplayRef>(null);
  
  // 运行/重启游戏
  const handleRun = () => {
    console.log('[游戏重启] 点击运行/重启按钮');
    
    // 1. 重新加载游戏iframe
    gameDisplayRef.current?.reloadGame();
    
    // 2. 切换吉祥物状态，播放 touchBodyHappyTurn 动画
    console.log('[游戏重启] 切换吉祥物到 gameRestart 状态');
    forceSetState('gameRestart');
    
    // 3. 如果有当前游戏，重新加载；否则运行新游戏
    if (currentGame) {
      console.log('[游戏重启] 重新加载当前游戏:', currentGame.config.title);
    } else {
      console.log('[游戏重启] 运行新游戏');
    }
  };

  // 畅玩游戏 - 跳转到游戏游玩页面
  const handlePlay = () => {
    const { gameAspectRatio } = useUIStore.getState();
    
    if (currentGame && currentGame.config) {
      // 如果有当前游戏，直接运行，并传递当前宽高比
      navigate(`/play/${currentGame.config.id}?aspect=${gameAspectRatio}`);
    } else {
      // 如果没有当前游戏，创建一个默认的测试游戏
      const defaultGame = {
        id: generateSnowflakeId(), // 使用雪花算法生成游戏ID
        title: '演示游戏',
        description: '这是一个演示游戏，用于测试游戏运行功能',
        url: 'data:text/html,<html><body><h1>演示游戏</h1></body></html>',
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
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      
      setCurrentGame(defaultGame);
      addToHistory(defaultGame);
      navigate(`/play/${defaultGame.id}?aspect=${gameAspectRatio}`);
    }
  };
  
  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-white via-sky-50 to-blue-50 rounded-[32px] shadow-2xl overflow-hidden relative">
      {/* 背景装饰星星 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute top-8 right-16 text-3xl animate-pulse">⭐</div>
        <div className="absolute top-24 left-12 text-2xl animate-bounce delay-500">✨</div>
        <div className="absolute bottom-32 right-24 text-3xl animate-pulse delay-1000">🌟</div>
        <div className="absolute bottom-16 left-20 text-2xl animate-bounce delay-1500">💫</div>
      </div>
      
      {/* 顶部标签栏 - 左侧标签 + 右侧运行按钮 */}
      <div className="flex-shrink-0 bg-gradient-to-br from-purple-400 via-pink-400 to-rose-400 text-white px-6 py-4 flex justify-between items-center border-b-4 border-purple-500 shadow-lg relative z-10 overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-2 right-10 w-10 h-10 bg-white rounded-full animate-pulse"></div>
          <div className="absolute bottom-2 left-8 w-8 h-8 bg-white rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 right-1/4 w-6 h-6 bg-white rounded-full animate-pulse delay-500"></div>
        </div>
        
        {/* 左侧：Tab切换按钮 */}
        <div className="flex items-center gap-2 relative z-10">
          {TABS.filter(tab => !tab.disabled).map((tab) => {
            const Icon = Icons[tab.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
            const isActive = activeTab === tab.key;
            
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  'px-6 py-3 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center gap-2 border-3',
                  isActive 
                    ? 'bg-white text-purple-600 shadow-2xl scale-105 border-white' 
                    : 'bg-white/20 text-white hover:bg-white/30 hover:scale-105 border-white/30'
                )}
              >
                {Icon && <Icon className="w-6 h-6" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
        
        {/* 右侧：运行/重启按钮 + 畅玩按钮 */}
        <div className="flex items-center gap-3 relative z-10">
          {/* 启动按钮 */}
          <button 
            onClick={handleRun}
            className="bg-gradient-to-br from-blue-400 to-cyan-500 hover:from-blue-500 hover:to-cyan-600 text-white font-bold px-8 py-3 rounded-2xl transition-all shadow-2xl flex items-center gap-3 text-lg transform hover:scale-110 border-3 border-white/50"
            title="启动游戏"
          >
            <RotateCcw className="w-6 h-6" /> 
            <span>启动</span>
          </button>
          
          {/* 畅玩按钮 */}
          <button 
            onClick={handlePlay}
            className="bg-gradient-to-br from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white font-bold px-8 py-3 rounded-2xl transition-all shadow-2xl flex items-center gap-3 text-lg transform hover:scale-110 border-3 border-white/50"
            title={!currentGame ? '点击体验' : '畅玩游戏'}
          >
            <Gamepad2 className="w-6 h-6" /> 
            <span>畅玩</span>
          </button>
        </div>
      </div>
      
      {/* 内容展示区 */}
      <div className="flex-1 overflow-hidden relative z-10">
        {activeTab === 'game' && <GameDisplay ref={gameDisplayRef} showHeader={false} />}
        {activeTab === 'assets' && <GameAssets />}
      </div>
    </div>
  );
};

