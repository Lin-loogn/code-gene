/**
 * 游戏控制按钮组件
 * 单一职责：提供游戏控制按钮（暂停、重启、音效、全屏）
 */
import React from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize, Minimize } from 'lucide-react';
import { cn } from '@/utils/helpers';

interface GameControlsProps {
  isPaused: boolean;
  isMuted: boolean;
  isFullscreen: boolean;
  onPause: () => void;
  onRestart: () => void;
  onToggleSound: () => void;
  onToggleFullscreen: () => void;
  variant?: 'toolbar' | 'panel';
}

export const GameControls: React.FC<GameControlsProps> = ({
  isPaused,
  isMuted,
  isFullscreen,
  onPause,
  onRestart,
  onToggleSound,
  onToggleFullscreen,
  variant = 'toolbar'
}) => {
  const isToolbar = variant === 'toolbar';
  
  const controls = [
    {
      id: 'pause',
      icon: isPaused ? Play : Pause,
      label: isPaused ? '继续' : '暂停',
      action: onPause,
      active: isPaused,
    },
    {
      id: 'restart',
      icon: RotateCcw,
      label: '重启',
      action: onRestart,
      active: false,
    },
    {
      id: 'sound',
      icon: isMuted ? VolumeX : Volume2,
      label: isMuted ? '开启音效' : '关闭音效',
      action: onToggleSound,
      active: !isMuted,
    },
    {
      id: 'fullscreen',
      icon: isFullscreen ? Minimize : Maximize,
      label: isFullscreen ? '退出全屏' : '全屏',
      action: onToggleFullscreen,
      active: isFullscreen,
    },
  ];
  
  return (
    <div className={cn(
      'flex items-center gap-2',
      isToolbar ? 'gap-3' : 'gap-2'
    )}>
      {controls.map((control) => {
        const Icon = control.icon;
        
        return (
          <button
            key={control.id}
            onClick={control.action}
            className={cn(
              'group relative rounded-full transition-all duration-300',
              'flex items-center justify-center',
              'hover:scale-110 active:scale-95',
              isToolbar 
                ? 'w-12 h-12 bg-white/90 hover:bg-white shadow-lg hover:shadow-xl' 
                : 'w-14 h-14 bg-gradient-to-br from-sky-400 to-cyan-500 hover:from-sky-500 hover:to-cyan-600 shadow-xl',
              control.active && !isToolbar && 'ring-4 ring-white/50'
            )}
            title={control.label}
          >
            <Icon className={cn(
              'transition-all',
              isToolbar 
                ? 'w-5 h-5 text-gray-700 group-hover:text-sky-600' 
                : 'w-6 h-6 text-white'
            )} />
            
            {/* 工具栏模式的标签 */}
            {isToolbar && (
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-medium text-gray-600 whitespace-nowrap">
                {control.label}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

