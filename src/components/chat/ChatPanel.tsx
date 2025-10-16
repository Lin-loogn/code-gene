/**
 * 聊天面板组件
 * 单一职责：整合聊天相关的子组件，处理聊天逻辑
 */
import React, { useEffect } from 'react';
import { MessageList } from './MessageList.tsx';
import { MessageInput } from './MessageInput.tsx';
import { useChatStore } from '@/store/useChatStore';
import { useGameStore } from '@/store/useGameStore';
import { gameApi } from '@/services/api';
import { WELCOME_MESSAGES } from '@/utils/constants';

export const ChatPanel: React.FC = () => {
  const { 
    messages, 
    isLoading, 
    conversationId,
    addMessage, 
    setLoading,
    setConversationId 
  } = useChatStore();
  
  const { setCurrentGame, addToHistory, updateGameStatus } = useGameStore();
  
  // 初始化欢迎消息
  useEffect(() => {
    if (messages.length === 0) {
      WELCOME_MESSAGES.forEach(msg => {
        addMessage({
          role: msg.role,
          content: msg.content,
        });
      });
    }
  }, []);
  
  // 处理发送消息
  const handleSendMessage = async (content: string) => {
    // 添加用户消息
    addMessage({
      role: 'user',
      content,
    });
    
    // 开始加载
    setLoading(true);
    
    try {
      // 调用API创建游戏
      const response = await gameApi.createGame({
        userMessage: content,
        conversationId: conversationId || undefined,
      });
      
      if (response.success && response.data) {
        const { game, conversationId: newConvId, assistantMessage } = response.data;
        
        // 更新会话ID
        if (newConvId) {
          setConversationId(newConvId);
        }
        
        // 添加助手回复
        addMessage({
          role: 'assistant',
          content: assistantMessage,
        });
        
        // 设置当前游戏
        setCurrentGame(game);
        addToHistory(game);
        
        // 更新游戏状态为加载中
        updateGameStatus('loading');
      } else {
        throw new Error(response.error || '创建游戏失败');
      }
    } catch (error) {
      console.error('Send message error:', error);
      
      // 添加错误消息
      addMessage({
        role: 'assistant',
        content: `哎呀，出错了！😢\n\n${error instanceof Error ? error.message : '未知错误'}\n\n请再试一次吧！`,
        status: 'error',
      });
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="flex flex-col h-full">
      {/* 整体聊天卡片 - 童趣风格 */}
      <div className="flex flex-col h-full bg-white rounded-3xl shadow-2xl border-[3px] border-cyan-500 overflow-hidden transform hover:shadow-3xl transition-shadow duration-300">
        {/* 头部 - 浅蓝绿色固定置顶 */}
        <div className="flex-shrink-0 bg-gradient-to-r from-cyan-400 to-blue-400 text-white p-4 text-center border-b-[2px] border-cyan-500 shadow-lg">
          <h2 className="text-lg font-bold drop-shadow-md">和AI小助手聊天吧</h2>
          <p className="text-sm text-white/90 mt-1">告诉它你想做什么游戏</p>
        </div>
        
        {/* 消息列表 - 可滚动区域 */}
        <MessageList />
        
        {/* 输入框 - 固定在底部 */}
        <MessageInput 
          onSend={handleSendMessage} 
          disabled={isLoading}
        />
      </div>
    </div>
  );
};

