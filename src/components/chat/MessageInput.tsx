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
  placeholder = '告诉我你想做什么游戏...',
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
    <div className="flex-shrink-0 p-3 border-t-4 border-secondary bg-white/80">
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
            'w-full bg-light border-2 border-secondary rounded-2xl p-3 pr-12',
            'resize-none overflow-y-auto',
            'focus:outline-none focus:ring-3 focus:ring-primary',
            'transition-all shadow-sm text-sm',
            'placeholder:text-dark/50',
            disabled && 'bg-neutral-100 cursor-not-allowed opacity-60'
          )}
          style={{ maxHeight: '90px', minHeight: '90px' }}
        />
        <button
          onClick={handleSend}
          disabled={disabled || !input.trim()}
          className={cn(
            'absolute right-2 bottom-2',
            'bg-accent hover:bg-accent/90 text-white',
            'w-8 h-8 rounded-full flex items-center justify-center',
            'shadow-md transition-all transform hover:scale-110',
            'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100'
          )}
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
      <div className="flex justify-end mt-2">
        <span className="text-xs text-dark/70">按Enter发送消息</span>
      </div>
    </div>
  );
};

