/**
 * 功能按钮组件
 * 单一职责：9:16模式下的竖向功能按钮组
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUIStore } from '@/store/useUIStore';
import { useGameStore } from '@/store/useGameStore';
import { useMascotAnimationStore } from '@/store/useMascotAnimationStore';
import { Monitor, Image, RotateCcw, Gamepad2 } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { generateSnowflakeId } from '@shared/utils/snowflake';

export const FunctionButtons: React.FC = () => {
  const navigate = useNavigate();
  const { activeTab, setActiveTab } = useUIStore();
  const { currentGame, setCurrentGame, addToHistory } = useGameStore();
  const { forceSetState } = useMascotAnimationStore();

  // 启动游戏
  const handleRun = () => {
    console.log('[游戏启动] 点击启动按钮');
    
    // 1. 触发游戏重新加载事件（通过全局事件触发GameWebView重新加载）
    window.dispatchEvent(new CustomEvent('game-reload'));
    
    // 2. 切换吉祥物状态，播放 touchBodyHappyTurn 动画
    console.log('[游戏启动] 切换吉祥物到 gameRestart 状态');
    forceSetState('gameRestart');
    
    // 3. 如果有当前游戏，重新加载；否则运行新游戏
    if (currentGame) {
      console.log('[游戏启动] 重新加载当前游戏:', currentGame.config.title);
    } else {
      console.log('[游戏启动] 运行新游戏');
    }
  };

  // 畅玩游戏 - 跳转到游戏游玩页面
  const handlePlay = () => {
    // 9:16模式下的畅玩按钮，固定传递9:16参数
    if (currentGame && currentGame.config) {
      navigate(`/play/${currentGame.config.id}?aspect=9:16`);
    } else {
      const defaultGame = {
        id: generateSnowflakeId(), // 使用雪花算法生成游戏ID
        title: '演示游戏',
        description: '这是一个演示游戏，用于测试游戏运行功能',
        url: 'data:text/html,<html><body><h1>演示游戏</h1></body></html>',
        code: `
          const canvas = document.getElementById('gameCanvas');
          const ctx = canvas.getContext('2d');
          
          canvas.width = 800;
          canvas.height = 600;
          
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
      navigate(`/play/${defaultGame.id}?aspect=9:16`);
    }
  };

  const buttons = [
    {
      id: 'game',
      icon: Monitor,
      label: '展示',
      onClick: () => setActiveTab('game'),
      active: activeTab === 'game',
    },
    {
      id: 'assets',
      icon: Image,
      label: '素材',
      onClick: () => setActiveTab('assets'),
      active: activeTab === 'assets',
    },
    {
      id: 'start',
      icon: RotateCcw,
      label: '启动',
      onClick: handleRun,
      active: false,
      color: 'from-blue-400 to-cyan-500'
    },
    {
      id: 'play',
      icon: Gamepad2,
      label: '畅玩',
      onClick: handlePlay,
      active: false,
      color: 'from-green-400 to-emerald-500'
    }
  ];

  return (
    <div className="flex flex-col items-center justify-between h-full py-8">
      {/* 上排按钮 - Tab切换 */}
      <div className="flex flex-col gap-6">
        {buttons.slice(0, 2).map((button) => {
          const Icon = button.icon;
          return (
            <button
              key={button.id}
              onClick={button.onClick}
              className={cn(
                'w-16 h-32 rounded-2xl flex flex-col items-center justify-center gap-1',
                'shadow-xl hover:shadow-2xl transition-all duration-300',
                'transform hover:scale-110 border-3',
                button.active 
                  ? 'bg-white text-purple-600 scale-105 border-white shadow-2xl'
                  : 'bg-white/20 text-white hover:bg-white/30 border-white/30'
              )}
              title={button.label}
            >
              <Icon className="w-8 h-8" />
              <div className="flex flex-col items-center">
                <span className="text-lg font-bold leading-none">{button.label[0]}</span>
                <span className="text-lg font-bold leading-none">{button.label[1]}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* 下排按钮 - 功能按钮 */}
      <div className="flex flex-col gap-6">
        {buttons.slice(2, 4).map((button) => {
          const Icon = button.icon;
          return (
            <button
              key={button.id}
              onClick={button.onClick}
              className={cn(
                'w-16 h-32 rounded-2xl flex flex-col items-center justify-center gap-1',
                'shadow-xl hover:shadow-2xl transition-all duration-300',
                'transform hover:scale-110 border-3 border-white/50',
                `bg-gradient-to-br ${button.color} text-white hover:scale-110`
              )}
              title={button.label}
            >
              <Icon className="w-8 h-8" />
              <div className="flex flex-col items-center">
                <span className="text-lg font-bold leading-none">{button.label[0]}</span>
                <span className="text-lg font-bold leading-none">{button.label[1]}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
