/**
 * 聊天面板组件
 * 单一职责：整合聊天相关的子组件，处理聊天逻辑
 */
import React, { useEffect } from 'react';
import { MessageList } from './MessageList.tsx';
import { MessageInput } from './MessageInput.tsx';
import { useChatStore } from '@/store/useChatStore';
import { useUIStore } from '@/store/useUIStore';
import { useDevelopmentConfigStore } from '@/store/useDevelopmentConfigStore';
import { useMascotAnimationStore } from '@/store/useMascotAnimationStore';
import { gameApi } from '@/services/api';
import { WELCOME_MESSAGES } from '@/utils/constants';
import { Smartphone, Monitor, Settings } from 'lucide-react';

export const ChatPanel: React.FC = () => {
  const { 
    messages, 
    isLoading, 
    addMessage, 
    setLoading
  } = useChatStore();
  
  const { gameAspectRatio, setGameAspectRatio } = useUIStore();
  const { config: developmentConfig } = useDevelopmentConfigStore();
  const { forceSetState } = useMascotAnimationStore();
  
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
        gameType: 'platform' as const,
        gameStyle: 'cute' as const,
        gameOrientation: 'landscape' as const,
        gameControl: 'keyboard' as const,
      };

      // 调用API创建游戏
      await gameApi.streamChat(
        Date.now(), // 使用时间戳作为sessionId
        {
          message: content,
          orientation: gameConfig.gameOrientation === 'landscape' ? 'horizontal' : 'vertical',
          gameContext: {
            isTemplate: false,
            gameConfig: {
              gameType: gameConfig.gameType,
              gameStyle: gameConfig.gameStyle,
              gameControl: gameConfig.gameControl,
            }
          }
        },
        (event: string, data: any) => {
          // 处理SSE事件
          console.log('SSE Event:', event, data);
          
          // 根据不同的SSE事件切换吉祥物状态
          if (event === 'progress' || event === 'thinking' || event === 'generating') {
            // 对话中间过程：每次变化都播放 sayShining，然后循环播放 workStudyTwoLoopHappy
            console.log('[聊天对话] 对话中间过程，切换到 dialogProgress 状态');
            forceSetState('dialogProgress');
          } else if (event === 'complete' || event === 'game_generated') {
            // 游戏生成完成：播放一次 levelupHappy
            console.log('[聊天对话] 游戏生成完成，切换到 gameGenerated 状态');
            forceSetState('gameGenerated');
          }
        }
      );
      
      // streamChat 是异步的，不返回数据，通过回调处理事件
      // 这里暂时添加一个简单的回复
      addMessage({
        role: 'assistant',
        content: '好的！我正在为你创建游戏，请稍等片刻～✨',
      });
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
    
    // 切换样式后，让吉祥物移动到游戏整体部分的位置，然后UI聚焦到AI聊天部分
    // 延迟一下确保布局已经更新
    setTimeout(() => {
      // 发送特殊事件，直接移动吉祥物到游戏部分位置，同时UI聚焦到chat
      window.dispatchEvent(new CustomEvent('aspect-ratio-changed', { 
        detail: { targetPanel: 'game', uiFocus: 'chat' } 
      }));
    }, 50);
  };

  // 打开配置覆盖层
  const handleOpenConfig = () => {
    window.dispatchEvent(new CustomEvent('open-config-overlay'));
  };
  
  return (
    <div className="flex flex-col h-full">
      {/* 整体聊天卡片 - 童趣对话气泡风格 */}
      <div className="flex flex-col h-full bg-white rounded-[28px] shadow-2xl overflow-hidden transform hover:shadow-3xl transition-all duration-300">
        {/* 顶部标题区域 */}
        <div className="flex-shrink-0 bg-gradient-to-br from-sky-400 via-blue-400 to-cyan-400 text-white px-6 py-4 flex items-center justify-between border-b-4 border-sky-500 shadow-lg">
          <button
            onClick={handleOpenConfig}
            className="w-12 h-12 bg-white/20 hover:bg-white/30 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center"
            title="设置游戏开发配置"
          >
            <Settings className="w-6 h-6" />
          </button>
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

