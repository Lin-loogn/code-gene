/**
 * 游戏游玩主页面 - 全新设计
 * 设计规范：画布沉浸、信息规整、操作集中
 */
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useGamePlayStore } from '@/store/useGamePlayStore';
import { useGameStore } from '@/store/useGameStore';
import { GamePlayDisplay } from '@/components/game-play';
import { Edit3, RotateCcw } from 'lucide-react';
import qieImage from '@/assets/images/qie.jpg';

export const GamePlayPage: React.FC = () => {
  const navigate = useNavigate();
  const { gameId } = useParams<{ gameId: string }>();
  const [searchParams] = useSearchParams();
  
  // 从URL参数获取宽高比，默认为16:9
  const urlAspectRatio = (searchParams.get('aspect') as '16:9' | '9:16') || '16:9';
  
  // 临时状态用于测试切换（之后可以隐藏）
  const [tempAspectRatio, setTempAspectRatio] = useState<'16:9' | '9:16'>(urlAspectRatio);
  
  // 当URL参数变化时，更新临时状态
  useEffect(() => {
    setTempAspectRatio(urlAspectRatio);
  }, [urlAspectRatio]);
  
  // 使用临时状态或URL参数
  const aspectRatio = tempAspectRatio;
  
  // 游戏游玩状态
  const {
    currentGame,
    controls,
    currentDialogue,
    setCurrentGame,
    setGameState,
    togglePause,
    toggleSound,
    toggleFullscreen,
    restartGame,
    resetGamePlay,
  } = useGamePlayStore();
  
  // 游戏库状态（获取游戏信息）
  const { gameHistory } = useGameStore();
  
  // 初始化：加载游戏信息
  useEffect(() => {
    if (!gameId) {
      navigate('/');
      return;
    }
    
    // 从历史记录中查找游戏 - 需要从GameConfig转换
    const gameConfig = gameHistory.find((g: any) => g.id === gameId);
    if (gameConfig) {
      // 转换为GameLibraryItem格式
      const game: any = {
        id: gameConfig.id,
        name: gameConfig.title,
        description: gameConfig.description || '一个有趣的游戏',
        type: 'my' as const,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      setCurrentGame(game);
      // 模拟加载过程
      setTimeout(() => {
        setGameState('ready');
      }, 2000);
    } else {
      // 游戏不存在，返回首页
      navigate('/');
    }
  }, [gameId, gameHistory, navigate, setCurrentGame, setGameState]);
  
  // 清理：离开页面时重置状态
  useEffect(() => {
    return () => {
      resetGamePlay();
      // 退出全屏
      if (document.fullscreenElement) {
        document.exitFullscreen?.();
      }
    };
  }, [resetGamePlay]);
  
  // 返回到开发页面
  const handleBack = () => {
    navigate('/development');
  };

  // 编辑游戏 - 跳转到游戏开发页面
  const handleEdit = () => {
    navigate('/development');
  };

  // 临时切换宽高比（测试用）
  const handleToggleAspectRatio = () => {
    setTempAspectRatio(prev => prev === '16:9' ? '9:16' : '16:9');
  };
  
  if (!currentGame) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🎮</div>
          <p className="text-2xl font-bold text-gray-700">加载游戏中...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="relative h-screen overflow-hidden bg-gradient-to-br from-sky-100 via-blue-50 to-orange-50">
      {/* 临时测试按钮 - 右上角（已隐藏） */}
      <div className="absolute top-4 right-4 z-50 hidden">
        <button
          onClick={handleToggleAspectRatio}
          className="bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2 text-sm border-2 border-white/50"
          title={`当前: ${aspectRatio} - 点击切换`}
        >
          <RotateCcw className="w-4 h-4" />
          <span>{aspectRatio}</span>
        </button>
      </div>
      
      {/* 背景装饰 - 云朵和星星（与开发页面一致） */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        {/* 云朵装饰 */}
        <div className="absolute top-20 left-10 w-24 h-12 bg-white rounded-full blur-sm animate-float"></div>
        <div className="absolute top-40 right-20 w-32 h-16 bg-white rounded-full blur-sm animate-float delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-28 h-14 bg-white rounded-full blur-sm animate-float delay-2000"></div>
        
        {/* 星星装饰 */}
        <div className="absolute top-24 right-1/4 text-4xl animate-bounce delay-500">⭐</div>
        <div className="absolute top-1/2 left-12 text-3xl animate-pulse delay-1000">✨</div>
        <div className="absolute bottom-24 right-16 text-3xl animate-bounce delay-1500">🌟</div>
      </div>
      
      {/* 主内容区 - 两栏栅格 */}
      <div className="relative z-10 flex h-full p-6 gap-6">
        {/* 左栏：吉祥物教练栏（280px固定） */}
        <div className="w-[280px] flex-shrink-0 flex flex-col">
          {/* 顶部：返回按钮 */}
          <div className="flex-shrink-0 mb-4">
            <button
              onClick={handleBack}
              className="w-full py-3.5 px-5 bg-gradient-to-r from-yellow-200 to-yellow-300 hover:from-yellow-300 hover:to-yellow-400 text-amber-900 font-bold rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 border-2 border-amber-400"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>返回</span>
            </button>
          </div>
          
          {/* 中间：吉祥物区域（占据剩余空间） */}
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            {/* 对话气泡 */}
            <div className="relative w-full">
              <div className="bg-gradient-to-br from-amber-50 to-yellow-100 rounded-3xl p-5 shadow-lg border-2 border-yellow-200">
                <p className="text-base font-bold text-gray-800 text-center leading-relaxed">
                  {currentDialogue || "你真是游戏高手！加油！"}
                </p>
              </div>
              {/* 气泡尾巴 - 底部中间 */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[12px] border-t-yellow-200"></div>
              </div>
            </div>
            
            {/* 吉祥物卡片 - 更大 */}
            <div className="bg-white rounded-[24px] shadow-xl p-6 flex items-center justify-center">
              <div className="w-[200px] h-[200px] rounded-2xl overflow-hidden">
                <img 
                  src={qieImage} 
                  alt="AI小企鹅" 
                  className="w-full h-full object-cover animate-float"
                  draggable={false}
                />
              </div>
            </div>
          </div>
          
          {/* 底部：快捷操作区 - 5个圆按钮 */}
          <div className="flex-shrink-0 mt-4">
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={togglePause}
                className="w-12 h-12 bg-gradient-to-br from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center"
                title={controls.pause ? "继续" : "暂停"}
              >
                {controls.pause ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                  </svg>
                )}
              </button>
              
              <button
                onClick={restartGame}
                className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 hover:from-purple-500 hover:to-pink-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center"
                title="重新开始"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
              
              <button
                onClick={toggleSound}
                className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center"
                title={controls.muted ? "开启音效" : "关闭音效"}
              >
                {controls.muted ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                )}
              </button>
              
              <button
                onClick={handleEdit}
                className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 hover:from-indigo-500 hover:to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center"
                title="编辑游戏"
              >
                <Edit3 className="w-5 h-5" />
              </button>
              
              <button
                onClick={toggleFullscreen}
                className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center"
                title="全屏"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* 柠檬黄虚线分隔 */}
        <div className="w-0.5 bg-gradient-to-b from-yellow-200 via-yellow-300 to-yellow-200 rounded-full opacity-60" 
             style={{ backgroundImage: 'repeating-linear-gradient(0deg, #fde047, #fde047 8px, transparent 8px, transparent 16px)' }}>
        </div>
        
        {/* 右栏：游戏区（自适应） */}
        <div className="flex-1 relative">
          <GamePlayDisplay 
            aspectRatio={aspectRatio}
            gameName={currentGame.name}
            isPaused={controls.pause}
          />
        </div>
      </div>
    </div>
  );
};

