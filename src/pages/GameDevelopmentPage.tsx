/**
 * 游戏开发页面
 * 单一职责：游戏开发主页面，整合聊天和游戏面板
 */
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { ChatPanel } from '@/components/chat';
import { GamePanel } from '@/components/game-panel';
import { GameDevelopmentLayout9x16 } from '@/components/layout/GameDevelopmentLayout9x16';
import { ConfigOverlay, EditConfigOverlay } from '@/components/config';
import { useUIStore } from '@/store/useUIStore';
import { useDevelopmentConfigStore } from '@/store/useDevelopmentConfigStore';

export const GameDevelopmentPage: React.FC = () => {
  const location = useLocation();
  const { gameAspectRatio } = useUIStore();
  const { clearConfig, isConfigComplete } = useDevelopmentConfigStore();
  const [focusedPanel, setFocusedPanel] = useState<'chat' | 'game' | null>('chat');
  // 配置覆盖层显示状态：每次进入页面时都显示
  const [showConfigOverlay, setShowConfigOverlay] = useState(true);
  // 编辑配置覆盖层显示状态
  const [showEditConfigOverlay, setShowEditConfigOverlay] = useState(false);
  
  // 每次进入游戏开发页面时，清除之前的配置并显示开发前配置浮窗
  useEffect(() => {
    // 清除之前的配置
    clearConfig();
    // 显示开发前配置浮窗
    setShowConfigOverlay(true);
    setShowEditConfigOverlay(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);
  
  // 监听吉祥物拖动事件
  useEffect(() => {
    const handleDragStart = () => {
      setFocusedPanel(null);
    };
    
    const handleDragEnd = (event: CustomEvent<{ focusedPanel: 'chat' | 'game' }>) => {
      setFocusedPanel(event.detail.focusedPanel);
    };
    
    window.addEventListener('mascot-drag-start' as any, handleDragStart);
    window.addEventListener('mascot-drag-end' as any, handleDragEnd);
    
    return () => {
      window.removeEventListener('mascot-drag-start' as any, handleDragStart);
      window.removeEventListener('mascot-drag-end' as any, handleDragEnd);
    };
  }, []);

  // 监听样式切换事件
  useEffect(() => {
    const handleAspectRatioChanged = (event: CustomEvent<{ targetPanel: 'chat' | 'game'; uiFocus: 'chat' | 'game' }>) => {
      const { uiFocus } = event.detail;
      setFocusedPanel(uiFocus);
    };
    
    window.addEventListener('aspect-ratio-changed' as any, handleAspectRatioChanged);
    return () => {
      window.removeEventListener('aspect-ratio-changed' as any, handleAspectRatioChanged);
    };
  }, []);
  
  // 处理面板聚焦
  const handlePanelFocus = (panel: 'chat' | 'game') => {
    console.log('Focusing panel:', panel);
    setFocusedPanel(panel);
    // 通知全局吉祥物
    window.dispatchEvent(new CustomEvent('dev-panel-focus', { 
      detail: { panel } 
    }));
  };

  // 处理关闭配置覆盖层
  const handleCloseConfigOverlay = () => {
    setShowConfigOverlay(false);
    // 发送配置覆盖层关闭事件，让吉祥物移动到游戏面板中心并聚焦到AI聊天
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('config-overlay-closed'));
      // 聚焦到AI聊天部分
      setFocusedPanel('chat');
      handlePanelFocus('chat');
    }, 50);
  };

  // 监听打开配置覆盖层事件
  useEffect(() => {
    const handleOpenConfigOverlay = () => {
      // 如果配置已完成，显示编辑配置覆盖层；否则显示初始配置覆盖层
      if (isConfigComplete) {
        setShowEditConfigOverlay(true);
      } else {
        setShowConfigOverlay(true);
      }
    };
    
    window.addEventListener('open-config-overlay' as any, handleOpenConfigOverlay);
    return () => {
      window.removeEventListener('open-config-overlay' as any, handleOpenConfigOverlay);
    };
  }, [isConfigComplete]);

  // 处理关闭编辑配置覆盖层
  const handleCloseEditConfigOverlay = () => {
    setShowEditConfigOverlay(false);
  };
  
  return (
    <div className="relative flex flex-col h-screen overflow-hidden bg-gradient-to-br from-sky-100 via-blue-50 to-orange-50">
      {/* 初始配置覆盖层 */}
      {showConfigOverlay && (
        <ConfigOverlay onClose={handleCloseConfigOverlay} />
      )}
      
      {/* 编辑配置覆盖层 */}
      {showEditConfigOverlay && (
        <EditConfigOverlay onClose={handleCloseEditConfigOverlay} />
      )}

      {/* 背景装饰 - 卡通云朵和星星 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        {/* 云朵装饰 */}
        <div className="absolute top-20 left-10 w-24 h-12 bg-white rounded-full blur-sm animate-float"></div>
        <div className="absolute top-40 right-20 w-32 h-16 bg-white rounded-full blur-sm animate-float delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-28 h-14 bg-white rounded-full blur-sm animate-float delay-2000"></div>
        
        {/* 星星装饰 */}
        <div className="absolute top-24 right-1/4 text-4xl animate-bounce delay-500">⭐</div>
        <div className="absolute top-1/2 left-12 text-3xl animate-pulse delay-1000">✨</div>
        <div className="absolute bottom-24 right-16 text-3xl animate-bounce delay-1500">🌟</div>
      </div>
      
      {/* 头部 */}
      <Header />
      
      {/* 主内容区 - 根据游戏比例调整布局 */}
      {gameAspectRatio === '16:9' ? (
        /* 16:9 横屏布局 - 左右分布 */
        <div className="flex-1 flex overflow-hidden gap-8 p-8 relative z-10">
          {/* 模糊覆盖层 - 当配置覆盖层显示时 */}
          {(showConfigOverlay || showEditConfigOverlay) && (
            <div className="absolute inset-0 bg-transparent blur-[2px] pointer-events-none z-20"></div>
          )}
          
          {/* 左侧聊天面板 - 固定宽度 */}
          <div 
            className={`w-[440px] flex-shrink-0 relative transition-all duration-300 ${
              (showConfigOverlay || showEditConfigOverlay)
                ? 'opacity-50 blur-[1px]'
                : focusedPanel === 'chat' 
                  ? 'opacity-100' 
                  : 'opacity-50 blur-[1px]'
            } ${(showConfigOverlay || showEditConfigOverlay) ? 'pointer-events-none' : ''}`}
            onClick={() => {
              if (!showConfigOverlay && !showEditConfigOverlay) {
                handlePanelFocus('chat');
              }
            }}
            style={{ cursor: (showConfigOverlay || showEditConfigOverlay) ? 'default' : 'pointer' }}
          >
            <ChatPanel />
          </div>
          
          {/* 右侧游戏面板 - 自适应宽度 */}
          <div 
            className={`flex-1 overflow-hidden relative transition-all duration-300 ${
              (showConfigOverlay || showEditConfigOverlay)
                ? 'opacity-50 blur-[1px]'
                : focusedPanel === 'game' 
                  ? 'opacity-100' 
                  : 'opacity-50 blur-[1px]'
            } ${(showConfigOverlay || showEditConfigOverlay) ? 'pointer-events-none' : ''}`}
            data-panel-container="game"
            onClick={() => {
              if (!showConfigOverlay && !showEditConfigOverlay) {
                handlePanelFocus('game');
              }
            }}
            style={{ cursor: (showConfigOverlay || showEditConfigOverlay) ? 'default' : 'pointer' }}
          >
            <GamePanel />
          </div>
        </div>
      ) : (
        /* 9:16 竖屏布局 - 专用布局 */
        <div className="flex-1 flex overflow-hidden gap-[30px] pl-[30px] pr-[30px] pt-8 pb-8 relative z-10">
          {/* 模糊覆盖层 - 当配置覆盖层显示时 */}
          {(showConfigOverlay || showEditConfigOverlay) && (
            <div className="absolute inset-0 bg-transparent blur-[2px] pointer-events-none z-20"></div>
          )}
          <GameDevelopmentLayout9x16 
            focusedPanel={focusedPanel}
            onPanelFocus={handlePanelFocus}
            showConfigOverlay={showConfigOverlay || showEditConfigOverlay}
          />
        </div>
      )}
      
      {/* 可拖动吉祥物 - 由全局 GlobalMascot 渲染 */}
    </div>
  );
};

