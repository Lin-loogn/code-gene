/**
 * 开发前配置页面
 * 单一职责：组织配置页面布局和处理配置流程逻辑
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { ConfigPanel, ConfigPageHeader } from '@/components/config';
import { ConfigStep } from '@/components/config/types';
import { useDevelopmentConfigStore } from '@/store/useDevelopmentConfigStore';
import { useUIStore } from '@/store/useUIStore';
import { GameType, GameStyle, GameOrientation, GameControl } from '@/types';
import { GameLibraryBackgroundLeft, GameLibraryBackgroundRight } from '@/components/game-library';
import { getQuestionData } from '@/utils/questionData';

export const DevelopmentConfigPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<ConfigStep>('initial');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, any>>({});
  
  // 使用开发配置状态管理
  const { 
    setGameType, 
    setGameStyle, 
    setGameOrientation, 
    setGameControl
  } = useDevelopmentConfigStore();
  
  // 使用UI状态管理
  const { setGameAspectRatio } = useUIStore();

  // 处理开始开发（直接开始或立刻开始）
  const handleStartDevelopment = () => {
    // 获取所有需要的配置步骤
    const configSteps: ConfigStep[] = ['gameOrientation', 'gameType', 'gameStyle', 'gameControl'];
    
    // 创建新的选项对象，为未选择的选项设置默认值（第一个选项）
    const finalOptions = { ...selectedOptions };
    configSteps.forEach(step => {
      if (!finalOptions[step]) {
        // 获取该步骤的第一个选项
        const questionData = getQuestionData(step);
        if (questionData.options.length > 0) {
          const firstOption = questionData.options[0];
          finalOptions[step] = firstOption;
        }
      }
    });
    
    // 应用所有配置（包括已选择和默认值）
    if (finalOptions.gameOrientation) {
      setGameOrientation(finalOptions.gameOrientation.id as GameOrientation);
      // 根据游戏方向设置宽高比
      if (finalOptions.gameOrientation.id === 'landscape') {
        setGameAspectRatio('16:9');
      } else if (finalOptions.gameOrientation.id === 'portrait') {
        setGameAspectRatio('9:16');
      }
    }
    if (finalOptions.gameType) {
      setGameType(finalOptions.gameType.id as GameType);
    }
    if (finalOptions.gameStyle) {
      setGameStyle(finalOptions.gameStyle.id as GameStyle);
    }
    if (finalOptions.gameControl) {
      setGameControl(finalOptions.gameControl.id as GameControl);
    }
    
    navigate('/development');
  };

  // 处理跳转到游戏库
  const handleGoToGameLibrary = () => {
    navigate('/select');
  };

  // 处理选项选择和步骤切换
  const handleOptionSelect = (option: { id: string; name: string }) => {
    setSelectedOptions(prev => ({ ...prev, [currentStep]: option }));
    
    // 将选择保存到开发配置store
    if (currentStep === 'gameOrientation') {
      setGameOrientation(option.id as GameOrientation);
    } else if (currentStep === 'gameType') {
      setGameType(option.id as GameType);
    } else if (currentStep === 'gameStyle') {
      setGameStyle(option.id as GameStyle);
    } else if (currentStep === 'gameControl') {
      setGameControl(option.id as GameControl);
    }
    
    // 根据选择更新步骤
    if (currentStep === 'initial') {
      if (option.id === 'new') {
        setCurrentStep('gameOrientation');
      } else {
        setCurrentStep('recentGames');
      }
    } else if (currentStep === 'gameOrientation') {
      setCurrentStep('gameType');
    } else if (currentStep === 'gameType') {
      setCurrentStep('gameStyle');
    } else if (currentStep === 'gameStyle') {
      setCurrentStep('gameControl');
    }
    // 操作选择完成后，配置就完成了，不需要再跳转到下一步
  };

  // 处理返回上一步
  const handleBack = () => {
    const stepMap: Record<ConfigStep, ConfigStep | null> = {
      'initial': null,
      'gameOrientation': 'initial',
      'gameType': 'gameOrientation',
      'gameStyle': 'gameType',
      'gameControl': 'gameStyle',
      'recentGames': 'initial',
    };
    
    const prevStep = stepMap[currentStep];
    if (prevStep) {
      setCurrentStep(prevStep);
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-light">
      {/* 头部导航栏 */}
      <Header />
      
      {/* 主内容区 */}
      <div className="flex-1 flex overflow-hidden px-6 py-6">
        {/* 左侧空白区域 - 吉祥物会显示在这里 */}
        <div className="flex-1 flex-shrink-0 relative flex items-center justify-center">
          {/* 吉祥物由全局 GlobalMascot 渲染 */}
          {/* 装饰背景 */}
          <GameLibraryBackgroundLeft />
        </div>
        
        {/* 中间配置区域 - 居中显示，固定最大宽度 */}
        <div 
          className="flex-shrink-0 flex flex-col overflow-hidden relative bg-white rounded-3xl shadow-2xl border-4 border-white/50 p-10" 
          style={{ width: '1200px', maxWidth: 'calc(100vw - 96px)' }}
        >
          {/* 页面标题 */}
          <ConfigPageHeader 
            onStartDevelopment={handleStartDevelopment}
            currentStep={currentStep}
            selectedOptions={selectedOptions}
          />
          
          {/* 配置面板 */}
          <ConfigPanel
            currentStep={currentStep}
            selectedOptions={selectedOptions}
            onOptionSelect={handleOptionSelect}
            onBack={handleBack}
            onStartDevelopment={handleStartDevelopment}
            onGoToGameLibrary={handleGoToGameLibrary}
          />
        </div>
        
        {/* 右侧空白区域 - 与左侧等宽 */}
        <div className="flex-1 flex-shrink-0 relative">
          {/* 装饰背景 */}
          <GameLibraryBackgroundRight />
        </div>
      </div>
    </div>
  );
};
