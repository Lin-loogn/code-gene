/**
 * 消息列表组件
 * 单一职责：展示所有聊天消息（新版气泡设计），并自动滚动到底部
 */
import React, { useEffect, useRef, useMemo } from 'react';
import { useChatStore } from '@/store/useChatStore';
import { MessageBubble } from './MessageBubble.tsx';
import { 
  ProcessBubble,
  CompleteBubble,
  ErrorBubble,
  CodeBlockCard 
} from './messages';
import type { ChatMessage } from '@/types';

export const MessageList: React.FC = () => {
  const { messages } = useChatStore();
  const bottomRef = useRef<HTMLDivElement>(null);
  
  // 自动滚动到底部
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  // 处理消息：同一轮对话的过程消息只保留最新的一个 ProcessBubble
  const processedMessages = useMemo(() => {
    const result: Array<ChatMessage | { type: 'process'; message: ChatMessage }> = [];
    const roundProcessMessages = new Map<string, ChatMessage>();
    
    // 第一遍：收集每个轮次最新的过程消息
    messages.forEach(msg => {
      const isProcessEvent = msg.eventType && ['thinking', 'generating', 'message'].includes(msg.eventType);
      
      if (isProcessEvent && msg.roundId) {
        // 过程消息：保留每个轮次最新的一条
        const existing = roundProcessMessages.get(msg.roundId);
        if (!existing || msg.timestamp > existing.timestamp) {
          roundProcessMessages.set(msg.roundId, msg);
        }
      }
    });
    
    // 第二遍：按顺序输出消息
    const processedRounds = new Set<string>();
    
    messages.forEach(msg => {
      const isProcessEvent = msg.eventType && ['thinking', 'generating', 'message'].includes(msg.eventType);
      
      if (isProcessEvent && msg.roundId) {
        // 过程消息：每个轮次只输出一次（最新的那条）
        if (!processedRounds.has(msg.roundId)) {
          const latestProcessMsg = roundProcessMessages.get(msg.roundId);
          if (latestProcessMsg) {
            result.push({ type: 'process', message: latestProcessMsg });
            processedRounds.add(msg.roundId);
          }
        }
        // 跳过其他过程消息
      } else {
        // 非过程消息：直接输出
        result.push(msg);
      }
    });
    
    return result;
  }, [messages]);
  
  // 渲染单条消息
  const renderMessage = (item: ChatMessage | { type: 'process'; message: ChatMessage }) => {
    // 处理合并后的过程消息
    if (typeof item === 'object' && 'type' in item && item.type === 'process') {
      const message = item.message;
      return (
        <ProcessBubble
          key={`${message.roundId}_process`}
          content={message.content}
          progress={message.progress || 0}
          isActive={true}
        />
      );
    }
    
    const message = item as ChatMessage;
    
    // 用户消息
    if (message.role === 'user' || !message.eventType) {
      return <MessageBubble key={message.id} message={message} />;
    }
    
    // AI 事件消息
    switch (message.eventType) {
      case 'code_block':
        return (
          <CodeBlockCard 
            key={message.id}
            language={message.metadata?.language || 'javascript'}
            code={message.metadata?.code || ''}
            description={message.metadata?.description}
          />
        );
        
      case 'complete':
        // 使用新的 CompleteBubble 显示完成消息
        const completeData = message.metadata?.completeData;
        return (
          <CompleteBubble
            key={message.id}
            content={completeData?.content || '游戏创建完成！🎮'}
            showConfetti={true}
          />
        );
        
      case 'error':
        // 使用新的 ErrorBubble 显示错误消息
        return (
          <ErrorBubble
            key={message.id}
            content={message.content}
            code={message.metadata?.code}
            onRetry={() => {
              // TODO: 实现重试逻辑
              console.log('重试：', message.id);
            }}
          />
        );
        
      default:
        return <MessageBubble key={message.id} message={message} />;
    }
  };
  
  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 bg-gradient-to-b from-sky-50/30 to-blue-50/40 homepage-scrollbar">
      {/* 消息列表 */}
      {processedMessages.map((item, index) => (
        <React.Fragment key={index}>
          {renderMessage(item)}
        </React.Fragment>
      ))}
      
      {/* 滚动锚点 */}
      <div ref={bottomRef} />
    </div>
  );
};

