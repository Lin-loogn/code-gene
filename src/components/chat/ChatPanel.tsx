/**
 * 聊天面板组件
 * 单一职责：整合聊天相关的子组件，处理聊天逻辑
 */
import React, { useEffect } from 'react';
import { MessageList } from './MessageList.tsx';
import { MessageInput } from './MessageInput.tsx';
import { useChatStore } from '@/store/useChatStore';
import { useGameStore } from '@/store/useGameStore';
import { useUIStore } from '@/store/useUIStore';
import { useDevelopmentConfigStore } from '@/store/useDevelopmentConfigStore';
import { gameApi } from '@/services/api';
import { WELCOME_MESSAGES } from '@/utils/constants';
import { Smartphone, Monitor } from 'lucide-react';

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
  const { gameAspectRatio, setGameAspectRatio } = useUIStore();
  const { config: developmentConfig } = useDevelopmentConfigStore();
  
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
      // 准备游戏配置参数
      const gameConfig = developmentConfig ? {
        gameType: developmentConfig.gameType,
        gameStyle: developmentConfig.gameStyle,
        gameOrientation: developmentConfig.gameOrientation,
        gameControl: developmentConfig.gameControl,
      } : {
        // 默认配置
        gameType: 'other' as const,
        gameStyle: 'other' as const,
        gameOrientation: 'landscape' as const,
        gameControl: 'other' as const,
      };

      // 调用API创建游戏
      const response = await gameApi.createGame({
        userMessage: content,
        conversationId: conversationId || undefined,
        gameConfig,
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

  // 切换游戏宽高比例
  const handleToggleAspectRatio = () => {
    const newRatio = gameAspectRatio === '16:9' ? '9:16' : '16:9';
    setGameAspectRatio(newRatio);
  };
  
  return (
    <div className="flex flex-col h-full">
      {/* 整体聊天卡片 - 童趣对话气泡风格 */}
      <div className="flex flex-col h-full bg-white rounded-[28px] shadow-2xl overflow-hidden transform hover:shadow-3xl transition-all duration-300">
        {/* 顶部标题区域 */}
        <div className="flex-shrink-0 bg-gradient-to-br from-sky-400 via-blue-400 to-cyan-400 text-white px-6 py-4 flex items-center justify-between border-b-4 border-sky-500 shadow-lg">
          <div></div>
          <h2 className="px-6 py-3 text-lg font-bold drop-shadow-lg font-kids">和AI小助手聊聊天吧</h2>
          <button
            onClick={handleToggleAspectRatio}
            className="w-12 h-12 bg-white/20 hover:bg-white/30 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center"
            title={gameAspectRatio === '16:9' ? '切换到竖屏模式' : '切换到横屏模式'}
          >
            {gameAspectRatio === '16:9' ? (
              <Smartphone className="w-6 h-6" />
            ) : (
              <Monitor className="w-6 h-6" />
            )}
          </button>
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

