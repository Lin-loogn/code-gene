/**
 * 聊天面板组件
 * 单一职责：整合聊天相关的子组件，处理聊天逻辑
 */
import React, { useEffect, useRef, useState } from 'react';
import { MessageList } from './MessageList.tsx';
import { MessageInput } from './MessageInput.tsx';
import { UnifiedProgressBar } from './UnifiedProgressBar';
import { StageStepper } from './StageStepper';
import { useChatStore } from '@/store/useChatStore';
import { useUIStore } from '@/store/useUIStore';
import { useGameStore } from '@/store/useGameStore';
import { useDevelopmentConfigStore } from '@/store/useDevelopmentConfigStore';
import { useMascotAnimationStore } from '@/store/useMascotAnimationStore';
import { gameApi, mockApi } from '@/services';
import { generateSnowflakeId } from '@/utils/snowflake';
import { WELCOME_MESSAGES } from '@/utils/constants';
<<<<<<< HEAD
import { Smartphone, Monitor } from 'lucide-react';
import type { CompleteEventData } from '@/types/api';
=======
import { Smartphone, Monitor, Settings } from 'lucide-react';
>>>>>>> b3bb86260cd06ecefdeef144e024dcf1952aab6a

export const ChatPanel: React.FC = () => {
  const { 
    messages, 
    isLoading, 
    addMessage,
    updateOrAddMessage,
    setLoading,
    conversationId,
    setConversationId
  } = useChatStore();
  
  const { gameAspectRatio, setGameAspectRatio } = useUIStore();
  const { currentGame, setCurrentGame, addToHistory } = useGameStore();
  const { config: developmentConfig } = useDevelopmentConfigStore();
  const { forceSetState } = useMascotAnimationStore();
  
  // Mock开关（开发调试用）
  const [useMock, setUseMock] = useState(false);
  
  // 用于记录是否是首次发送消息
  const isFirstMessageRef = useRef(true);
  
  // 进度和状态跟踪
  const [currentProgress, setCurrentProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState('准备就绪');
  const [currentStatus, setCurrentStatus] = useState<'working' | 'complete' | 'error'>('working');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // 当前回合ID
  const currentRoundIdRef = useRef<string>();
  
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
    // 生成新回合ID
    const roundId = `round_${generateSnowflakeId()}`;
    currentRoundIdRef.current = roundId;
    
    // 添加用户消息
    addMessage({
      role: 'user',
      content,
      eventType: 'user',
      roundId,
    });
    
    // 开始生成
    setIsGenerating(true);
    setLoading(true);
    setCurrentProgress(0);
    setCurrentStage('准备开始...');
    setCurrentStatus('working');
    
    try {
      // 首次发送消息时，生成会话ID
      let sessionId: number;
      if (isFirstMessageRef.current || !conversationId) {
        sessionId = generateSnowflakeId();
        setConversationId(sessionId.toString());
        isFirstMessageRef.current = false;
        console.log('🆔 生成新会话ID:', sessionId);
      } else {
        sessionId = parseInt(conversationId);
        console.log('🔄 使用已有会话ID:', sessionId);
      }
      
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

      // 构建游戏上下文（如果是修改游戏，传入gameId和版本）
      const gameContext = {
        isTemplate: false,
        gameConfig: {
          gameType: gameConfig.gameType,
          gameStyle: gameConfig.gameStyle,
          gameControl: gameConfig.gameControl,
        },
        // 如果已有游戏，传入gameId和版本（用于修改游戏）
        ...(currentGame && {
          gameId: currentGame.config.id, // 已经是number类型，由雪花算法生成
          gameVersion: 1, // TODO: 从currentGame获取版本号
        }),
      };

      console.log('📤 发送请求:', {
        sessionId,
        orientation: gameConfig.gameOrientation === 'landscape' ? 'horizontal' : 'vertical',
        gameContext,
      });

      // 选择使用真实API或Mock API
      const api = useMock ? mockApi : gameApi;
      
      // 调用API创建/修改游戏
      await api.streamChat(
        sessionId,
        {
          message: content,
          orientation: gameConfig.gameOrientation === 'landscape' ? 'horizontal' : 'vertical',
          gameContext: gameContext as any,
        },
        (event: string, data: any) => {
          // 处理SSE事件
          console.log('📨 SSE事件:', event, data);
          
          // 根据不同的SSE事件处理
          switch (event) {
            case 'thinking':
              // 思考事件
              forceSetState('dialogProgress');
              
              if (data.content && data.id) {
                updateOrAddMessage(data.id, {
                  role: 'assistant',
                  eventType: 'thinking',
                  content: data.content,
                  progress: data.progress,
                  roundId: currentRoundIdRef.current,
                });
                
                // 更新进度和状态
                setCurrentProgress(data.progress || 0);
                setCurrentStage(data.content);
              }
              break;
              
            case 'generating':
              // 生成事件
              forceSetState('dialogProgress');
              
              if (data.content && data.id) {
                updateOrAddMessage(data.id, {
                  role: 'assistant',
                  eventType: 'generating',
                  content: data.content,
                  progress: data.progress,
                  roundId: currentRoundIdRef.current,
                });
                
                // 更新进度和状态
                setCurrentProgress(data.progress || 0);
                setCurrentStage(data.content);
              }
              break;
              
            case 'message':
              // AI说明消息
              if (data.id) {
                updateOrAddMessage(data.id, {
                  role: 'assistant',
                  eventType: 'message',
                  content: data.content,
                  progress: data.progress,
                  roundId: currentRoundIdRef.current,
                });
              }
              break;
              
            case 'complete':
              // 游戏生成完成
              forceSetState('gameGenerated');
              
              const completeData = data as CompleteEventData;
              console.log('✅ 游戏生成完成:', completeData);
              
              // 更新进度和状态
              setCurrentProgress(100);
              setCurrentStage('生成完成！');
              setCurrentStatus('complete');
              setIsGenerating(false);
              
              // 保存游戏信息到store
              const gameConfig = {
                id: completeData.gameId,
                title: completeData.title,
                description: completeData.description,
                code: '',
                createdAt: completeData.createdAt,
                updatedAt: completeData.createdAt,
              };
              
              setCurrentGame(gameConfig);
              addToHistory(gameConfig);
              
              // 添加完成消息（包含 content 字段）
              addMessage({
                role: 'assistant',
                eventType: 'complete',
                content: completeData.content || completeData.title, // 使用 content 字段
                roundId: currentRoundIdRef.current,
                metadata: { completeData },
              });
              
              // 通知游戏面板加载游戏
              window.dispatchEvent(new CustomEvent('game-created', {
                detail: { gameData: completeData }
              }));
              break;
              
            case 'error':
              // 错误处理
              console.error('❌ SSE错误:', data);
              
              // 更新状态
              setCurrentStatus('error');
              setCurrentStage('生成失败');
              setIsGenerating(false);
              
              if (data.id) {
                updateOrAddMessage(data.id, {
                  role: 'assistant',
                  eventType: 'error',
                  content: data.error,
                  status: 'error',
                  progress: data.progress,
                  roundId: currentRoundIdRef.current,
                  metadata: { code: data.code },
                });
              }
              break;
          }
        }
      );
      
    } catch (error) {
      console.error('❌ 发送消息失败:', error);
      
      // 更新状态
      setCurrentStatus('error');
      setCurrentStage('连接失败');
      setIsGenerating(false);
      
      // 添加错误消息
      addMessage({
        role: 'assistant',
        eventType: 'error',
        content: `哎呀，出错了！😢\n\n${error instanceof Error ? error.message : '未知错误'}\n\n请再试一次吧！`,
        status: 'error',
        roundId: currentRoundIdRef.current,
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
    <div className="flex flex-col h-full gap-3">
      {/* 整体聊天卡片 - 童趣对话气泡风格 */}
      <div className="flex flex-col h-full bg-white rounded-[28px] shadow-2xl overflow-hidden transform hover:shadow-3xl transition-all duration-300">
        {/* 顶部标题区域 */}
        <div className="flex-shrink-0 bg-gradient-to-br from-sky-400 via-blue-400 to-cyan-400 text-white px-6 py-4 flex items-center justify-between border-b-4 border-sky-500 shadow-lg">
<<<<<<< HEAD
          {/* 左侧：Mock开关（开发调试用） */}
          <div className="flex items-center gap-2">
            {import.meta.env.DEV && (
              <label className="flex items-center gap-1.5 text-xs cursor-pointer bg-white/20 px-2 py-1 rounded-full hover:bg-white/30 transition-colors">
                <input
                  type="checkbox"
                  checked={useMock}
                  onChange={(e) => setUseMock(e.target.checked)}
                  className="w-3 h-3"
                />
                <span>Mock</span>
              </label>
            )}
          </div>
          
          {/* 中间：标题 */}
=======
          <button
            onClick={handleOpenConfig}
            className="w-12 h-12 bg-white/20 hover:bg-white/30 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center"
            title="设置游戏开发配置"
          >
            <Settings className="w-6 h-6" />
          </button>
>>>>>>> b3bb86260cd06ecefdeef144e024dcf1952aab6a
          <h2 className="px-6 py-3 text-lg font-bold drop-shadow-lg font-kids">和AI小助手聊聊天吧</h2>
          
          {/* 右侧：切换按钮 */}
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
        
        {/* 统一全局进度条（生成时显示） */}
        {isGenerating && (
          <div className="px-6 pt-3 pb-2 animate-fadeIn space-y-3">
            <UnifiedProgressBar 
              progress={currentProgress}
              stage={currentStage}
              isActive={isGenerating && currentStatus === 'working'}
              status={currentStatus}
            />
            
            {/* 阶段步骤器 */}
            <StageStepper 
              progress={currentProgress}
              status={currentStatus}
            />
          </div>
        )}
        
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

