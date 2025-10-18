/**
 * 对话气泡组件
 * 单一职责：显示动态对话内容
 */
import React, { useEffect, useState } from 'react';
import { DialogueVariant } from '@/types/gameplay';

interface GameDialogueProps {
  message: string;
  variant?: DialogueVariant;
  showTypingEffect?: boolean;
}

export const GameDialogue: React.FC<GameDialogueProps> = ({ 
  message, 
  variant = 'default',
  showTypingEffect = false 
}) => {
  const [displayedMessage, setDisplayedMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // 打字机效果
  useEffect(() => {
    if (!showTypingEffect) {
      setDisplayedMessage(message);
      return;
    }
    
    setIsTyping(true);
    setDisplayedMessage('');
    let index = 0;
    
    const timer = setInterval(() => {
      if (index < message.length) {
        setDisplayedMessage((prev) => prev + message[index]);
        index++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, 50);
    
    return () => clearInterval(timer);
  }, [message, showTypingEffect]);
  
  // 根据变体选择样式
  const variantStyles = {
    default: 'bg-gradient-to-br from-yellow-100 via-amber-50 to-orange-100 border-yellow-300',
    success: 'bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100 border-green-300',
    warning: 'bg-gradient-to-br from-orange-100 via-yellow-50 to-amber-100 border-orange-300',
    info: 'bg-gradient-to-br from-blue-100 via-sky-50 to-cyan-100 border-blue-300',
  };
  
  return (
    <div className="relative mb-6 animate-float">
      <div className={`${variantStyles[variant]} rounded-2xl p-6 shadow-xl border-4 relative overflow-hidden`}>
        {/* 背景光晕效果 */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
        
        {/* 对话内容 */}
        <div className="relative z-10">
          <p className="text-lg font-bold text-center text-gray-800 leading-relaxed">
            {displayedMessage}
            {isTyping && <span className="animate-pulse">|</span>}
          </p>
        </div>
        
        {/* 气泡尾巴 */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
          <div className={`w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-t-[16px] ${variant === 'default' ? 'border-t-yellow-300' : variant === 'success' ? 'border-t-green-300' : variant === 'warning' ? 'border-t-orange-300' : 'border-t-blue-300'}`}></div>
        </div>
      </div>
    </div>
  );
};

