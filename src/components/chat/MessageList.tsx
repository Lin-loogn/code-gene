/**
 * 消息列表组件
 * 单一职责：展示所有聊天消息，并自动滚动到底部
 */
import React, { useEffect, useRef } from 'react';
import { useChatStore } from '@/store/useChatStore';
import { MessageBubble } from './MessageBubble.tsx';
import { Loader2 } from 'lucide-react';

export const MessageList: React.FC = () => {
  const { messages, isLoading } = useChatStore();
  const bottomRef = useRef<HTMLDivElement>(null);
  
  // 自动滚动到底部
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);
  
  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5 bg-gradient-to-b from-sky-50/30 to-blue-50/40 homepage-scrollbar">
      {/* 消息列表 */}
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      
      {/* 加载指示器 - 童趣动画效果 */}
      {isLoading && (
        <div className="flex gap-4 animate-fade-in">
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-xl animate-bounce border-4 border-white">
            <span className="text-2xl">🤖</span>
          </div>
          <div className="bg-white border-[3px] border-sky-200 rounded-[20px] rounded-tl-none px-5 py-4 shadow-lg">
            <div className="flex items-center gap-3">
              <Loader2 className="w-6 h-6 animate-spin text-sky-500" />
              <span className="text-lg font-bold text-sky-600 font-kids">小机器人正在生成你的游戏...</span>
              <span className="text-xl animate-pulse">✨</span>
            </div>
          </div>
        </div>
      )}
      
      {/* 滚动锚点 */}
      <div ref={bottomRef} />
    </div>
  );
};

