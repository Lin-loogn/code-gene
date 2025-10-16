/**
 * 消息气泡组件
 * 单一职责：展示单条聊天消息
 */
import React from 'react';
import { ChatMessage } from '@/types';
import { formatTimestamp, cn } from '@/utils/helpers';

interface MessageBubbleProps {
  message: ChatMessage;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const isAssistant = message.role === 'assistant';
  
  return (
    <div
      className={cn(
        'flex gap-2 animate-fade-in',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      {/* AI消息 */}
      {isAssistant && (
        <>
          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-md">
            <span className="text-white text-xs font-bold">AI</span>
          </div>
          <div className="max-w-[80%]">
            <div
              className={cn(
                'bg-secondary/50 rounded-2xl rounded-tl-none px-3 py-2.5 shadow-sm',
                message.status === 'error' && 'bg-red-100 border-2 border-red-300'
              )}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                {message.content}
              </p>
            </div>
            <span className="text-xs text-dark/60 ml-1 mt-1 inline-block">
              {formatTimestamp(message.timestamp)}
            </span>
          </div>
        </>
      )}
      
      {/* 用户消息 */}
      {isUser && (
        <>
          <div className="max-w-[80%]">
            <div className="bg-accent/70 rounded-2xl rounded-tr-none px-3 py-2.5 shadow-sm">
              <p className="text-sm leading-relaxed whitespace-pre-wrap break-words text-white">
                {message.content}
              </p>
            </div>
            <span className="text-xs text-dark/60 ml-1 mt-1 inline-block text-right block">
              {formatTimestamp(message.timestamp)}
            </span>
            
            {/* 发送状态指示器 */}
            {message.status === 'sending' && (
              <div className="flex items-center justify-end gap-1 mt-1">
                <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce delay-100" />
                <div className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce delay-200" />
              </div>
            )}
          </div>
          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-white overflow-hidden shadow-md border-2 border-primary">
            <div className="w-full h-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-bold text-xs">
              小
            </div>
          </div>
        </>
      )}
    </div>
  );
};

