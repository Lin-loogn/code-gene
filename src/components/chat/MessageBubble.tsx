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
        'flex gap-4 animate-fade-in',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      {/* AI消息 - 童趣气泡风格 */}
      {isAssistant && (
        <>
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-xl border-4 border-white animate-bounce-subtle">
            <span className="text-2xl">🤖</span>
          </div>
          <div className="max-w-[72%]">
            <div
              className={cn(
                'bg-white border-[3px] border-sky-200 rounded-[20px] rounded-tl-none px-5 py-4 shadow-lg',
                message.status === 'error' && 'bg-red-50 border-red-300 border-[3px]'
              )}
            >
              <p className="text-lg leading-relaxed whitespace-pre-wrap break-words text-gray-800 font-medium font-kids">
                {message.content}
              </p>
            </div>
            <span className="text-xs text-sky-600/80 font-medium ml-3 mt-2 inline-block">
              {formatTimestamp(message.timestamp)}
            </span>
          </div>
        </>
      )}
      
      {/* 用户消息 - 温暖橙色气泡 */}
      {isUser && (
        <>
          <div className="max-w-[72%]">
            <div className="bg-gradient-to-br from-orange-400 via-orange-500 to-red-400 rounded-[20px] rounded-tr-none px-5 py-4 shadow-xl border-[3px] border-orange-300">
              <p className="text-lg leading-relaxed whitespace-pre-wrap break-words text-white font-medium font-kids">
                {message.content}
              </p>
            </div>
            <span className="text-xs text-gray-500 font-medium mr-3 mt-2 inline-block text-right block">
              {formatTimestamp(message.timestamp)}
            </span>
            
            {/* 发送状态指示器 */}
            {message.status === 'sending' && (
              <div className="flex items-center justify-end gap-1.5 mt-2">
                <div className="w-2.5 h-2.5 bg-orange-400 rounded-full animate-bounce shadow-md" />
                <div className="w-2.5 h-2.5 bg-orange-400 rounded-full animate-bounce delay-100 shadow-md" />
                <div className="w-2.5 h-2.5 bg-orange-400 rounded-full animate-bounce delay-200 shadow-md" />
              </div>
            )}
          </div>
          <div className="flex-shrink-0 w-12 h-12 rounded-full overflow-hidden shadow-xl border-4 border-white">
            <div className="w-full h-full bg-gradient-to-br from-orange-400 to-red-400 flex items-center justify-center">
              <span className="text-2xl">👦</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

