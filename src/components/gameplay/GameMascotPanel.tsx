/**
 * 左侧吉祥物互动面板组件
 * 单一职责：显示吉祥物、对话气泡和快捷操作
 */
import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { GameMascotAvatar } from './GameMascotAvatar';
import { GameDialogue } from './GameDialogue';
import { GameControls } from './GameControls';
import { GameState, MascotAnimation, DialogueVariant } from '@/types/gameplay';

interface GameMascotPanelProps {
  gameState: GameState;
  mascotAnimation: MascotAnimation;
  dialogue: string;
  dialogueVariant?: DialogueVariant;
  isPaused: boolean;
  isMuted: boolean;
  isFullscreen: boolean;
  onBack: () => void;
  onPause: () => void;
  onRestart: () => void;
  onToggleSound: () => void;
  onToggleFullscreen: () => void;
}

export const GameMascotPanel: React.FC<GameMascotPanelProps> = ({
  gameState,
  mascotAnimation,
  dialogue,
  dialogueVariant,
  isPaused,
  isMuted,
  isFullscreen,
  onBack,
  onPause,
  onRestart,
  onToggleSound,
  onToggleFullscreen,
}) => {
  // 根据游戏状态选择对话变体
  const getDialogueVariant = (): DialogueVariant => {
    if (dialogueVariant) return dialogueVariant;
    
    switch (gameState) {
      case 'victory':
        return 'success';
      case 'gameOver':
        return 'warning';
      case 'paused':
        return 'info';
      default:
        return 'default';
    }
  };
  
  return (
    <div className="w-[280px] flex-shrink-0 flex flex-col h-full p-6 bg-white/95 backdrop-blur-sm rounded-[28px] shadow-2xl border-6 border-sky-300 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50/50 via-cyan-50/30 to-blue-50/50 pointer-events-none"></div>
      
      {/* 内容区域 */}
      <div className="relative z-10 flex flex-col h-full">
        {/* 标题 */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-sky-500 to-cyan-600 bg-clip-text text-transparent">
            玩游戏界面
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-sky-400 to-cyan-400 rounded-full mx-auto mt-2"></div>
        </div>
        
        {/* 返回按钮 */}
        <button
          onClick={onBack}
          className="w-full mb-6 px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-white font-bold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>返回</span>
        </button>
        
        {/* 吉祥物头像 */}
        <div className="mb-6">
          <GameMascotAvatar 
            animation={mascotAnimation} 
            size="md"
          />
        </div>
        
        {/* 对话气泡 */}
        <div className="mb-6 flex-shrink-0">
          <GameDialogue 
            message={dialogue}
            variant={getDialogueVariant()}
          />
        </div>
        
        {/* 快捷控制按钮 */}
        <div className="mt-auto">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-gray-600 mb-3 text-center">快捷操作</h3>
            <div className="flex justify-center">
              <GameControls
                isPaused={isPaused}
                isMuted={isMuted}
                isFullscreen={isFullscreen}
                onPause={onPause}
                onRestart={onRestart}
                onToggleSound={onToggleSound}
                onToggleFullscreen={onToggleFullscreen}
                variant="panel"
              />
            </div>
          </div>
          
          {/* 提示文字 */}
          <div className="text-center">
            <p className="text-xs text-gray-500">
              💡 使用上方按钮控制游戏
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

