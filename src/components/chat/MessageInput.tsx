/**
 * 消息输入组件
 * 单一职责：处理用户输入和发送消息
 */
import React, { useState, useRef, KeyboardEvent } from 'react';
import { Send } from 'lucide-react';
import { cn } from '@/utils/helpers';

interface MessageInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export const MessageInput: React.FC<MessageInputProps> = ({
  onSend,
  disabled = false,
  placeholder = '告诉我你想做什么游戏吧～（例如：太空射击、迷宫逃脱）',
}) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // 处理发送
  const handleSend = () => {
    const trimmedInput = input.trim();
    if (trimmedInput && !disabled) {
      onSend(trimmedInput);
      setInput('');
      
      // 重置textarea高度
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };
  
  // 处理Enter键发送
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  
  // 自动调整textarea高度
  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 150) + 'px';
  };
  
  return (
    <div className="flex-shrink-0 p-5 border-t-4 border-sky-200 bg-gradient-to-b from-white to-sky-50/40">
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          className={cn(
            'w-full bg-white border-[3px] border-sky-300 rounded-[20px] p-4 pr-16 font-kids',
            'resize-none overflow-y-auto',
            'focus:outline-none focus:ring-4 focus:ring-orange-300 focus:border-orange-400',
            'transition-all shadow-lg text-lg',
            'placeholder:text-gray-400 placeholder:text-base',
            disabled && 'bg-gray-100 cursor-not-allowed opacity-60'
          )}
          style={{ maxHeight: '110px', minHeight: '64px' }}
        />
        <button
          onClick={handleSend}
          disabled={disabled || !input.trim()}
          className={cn(
            'absolute right-3 bottom-3',
            'bg-gradient-to-br from-orange-400 via-orange-500 to-red-400 hover:from-orange-500 hover:to-red-500 text-white',
            'w-12 h-12 rounded-full flex items-center justify-center',
            'shadow-xl transition-all transform hover:scale-125 hover:rotate-12',
            'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:rotate-0',
            'border-2 border-white'
          )}
        >
          <Send className="w-6 h-6" />
        </button>

      </div>
    </div>
  );
};

