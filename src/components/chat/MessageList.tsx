/**
 * 消息列表组件
 * 单一职责：展示所有聊天消息，并自动滚动到底部
 */
import React, { useEffect, useRef } from 'react';
import { useChatStore } from '@/store/useChatStore';
import { MessageBubble } from './MessageBubble.tsx';
import { Bot, Loader2 } from 'lucide-react';

export const MessageList: React.FC = () => {
  const { messages, isLoading } = useChatStore();
  const bottomRef = useRef<HTMLDivElement>(null);
  
  // 自动滚动到底部
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);
  
  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4" style={{
      scrollbarWidth: 'thin',
      scrollbarColor: '#6DB0E8 #E6F0FA'
    }}>
      {/* 消息列表 */}
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      
      {/* 加载指示器 */}
      {isLoading && (
        <div className="flex gap-2 animate-fade-in">
          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-md">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div className="bg-secondary/50 rounded-2xl rounded-tl-none px-3 py-2 shadow-sm">
            <div className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-primary" />
              <span className="text-sm">正在思考...</span>
            </div>
          </div>
        </div>
      )}
      
      {/* 滚动锚点 */}
      <div ref={bottomRef} />
    </div>
  );
};

