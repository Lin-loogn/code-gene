/**
 * 顶部悬浮工具栏组件
 * 单一职责：显示游戏信息和控制按钮
 */
import React, { useEffect, useState } from 'react';
import { ArrowLeft, Trophy } from 'lucide-react';
import { GameControls } from './GameControls';
import { GameConfig, GameData } from '@/types/gameplay';

interface GameToolbarProps {
  gameConfig: GameConfig;
  gameData: GameData;
  isPaused: boolean;
  isMuted: boolean;
  isFullscreen: boolean;
  onBack: () => void;
  onPause: () => void;
  onRestart: () => void;
  onToggleSound: () => void;
  onToggleFullscreen: () => void;
}

export const GameToolbar: React.FC<GameToolbarProps> = ({
  gameConfig,
  gameData,
  isPaused,
  isMuted,
  isFullscreen,
  onBack,
  onPause,
  onRestart,
  onToggleSound,
  onToggleFullscreen,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastMouseMove, setLastMouseMove] = useState(Date.now());
  
  // 自动隐藏工具栏（鼠标不活动3秒后）
  useEffect(() => {
    const handleMouseMove = () => {
      setIsVisible(true);
      setLastMouseMove(Date.now());
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    const hideTimer = setInterval(() => {
      if (Date.now() - lastMouseMove > 3000) {
        setIsVisible(false);
      }
    }, 1000);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(hideTimer);
    };
  }, [lastMouseMove]);
  
  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isVisible || isPaused ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="bg-white/90 backdrop-blur-md shadow-lg border-b-2 border-sky-200">
        <div className="px-8 py-4 flex items-center justify-between">
          {/* 左侧：返回按钮 + 游戏信息 */}
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 font-bold rounded-full transition-all shadow-md hover:shadow-lg"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>返回</span>
            </button>
            
            <div className="h-8 w-px bg-gray-300"></div>
            
            <div>
              <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                {gameConfig.title}
              </h1>
              <p className="text-sm text-gray-500">
                {gameConfig.type === 'platformer' ? '平台跳跃' : 
                 gameConfig.type === 'shooter' ? '射击游戏' : 
                 gameConfig.type === 'puzzle' ? '益智游戏' : 
                 gameConfig.type === 'racing' ? '赛车游戏' : '自定义'}
              </p>
            </div>
          </div>
          
          {/* 中间：游戏控制按钮 */}
          <div className="flex items-center gap-2">
            <GameControls
              isPaused={isPaused}
              isMuted={isMuted}
              isFullscreen={isFullscreen}
              onPause={onPause}
              onRestart={onRestart}
              onToggleSound={onToggleSound}
              onToggleFullscreen={onToggleFullscreen}
              variant="toolbar"
            />
          </div>
          
          {/* 右侧：游戏数据 */}
          <div className="flex items-center gap-6">
            {/* 分数 */}
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full border-2 border-yellow-300">
              <Trophy className="w-5 h-5 text-yellow-600" />
              <div className="text-sm">
                <div className="text-xs text-yellow-700 font-medium">分数</div>
                <div className="text-lg font-bold text-yellow-800">{gameData.score}</div>
              </div>
            </div>
            
            {/* 生命值 */}
            {gameData.lives !== undefined && (
              <div className="flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-red-100 to-pink-100 rounded-full border-2 border-red-300">
                <div className="flex gap-1">
                  {Array.from({ length: gameData.lives }).map((_, i) => (
                    <span key={i} className="text-lg">❤️</span>
                  ))}
                </div>
              </div>
            )}
            
            {/* 关卡 */}
            <div className="px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full border-2 border-blue-300">
              <div className="text-sm">
                <div className="text-xs text-blue-700 font-medium">关卡</div>
                <div className="text-lg font-bold text-blue-800">{gameData.level}</div>
              </div>
            </div>
            
            {/* 用户头像 */}
            <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
              小明
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

