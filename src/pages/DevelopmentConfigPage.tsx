/**
 * 开发前配置页面
 * 单一职责：组织配置页面布局和处理配置流程逻辑
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { FixedMascotPanel } from '@/components/mascot';
import { ConfigPanel, ConfigPageHeader } from '@/components/config';
import { ConfigStep } from '@/components/config/types';
import { useDevelopmentConfigStore } from '@/store/useDevelopmentConfigStore';
import { useUIStore } from '@/store/useUIStore';
import { GameType, GameStyle, GameOrientation, GameControl } from '@/types';

export const DevelopmentConfigPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<ConfigStep>('initial');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, any>>({});
  const [mascotMessage, setMascotMessage] = useState('');
  
  // 使用开发配置状态管理
  const { 
    setGameType, 
    setGameStyle, 
    setGameOrientation, 
    setGameControl,
    isConfigComplete 
  } = useDevelopmentConfigStore();
  
  // 使用UI状态管理
  const { setGameAspectRatio } = useUIStore();

  // 处理开始开发
  const handleStartDevelopment = () => {
    // 根据游戏方向设置默认宽高比
    const gameOrientation = selectedOptions.gameOrientation?.id;
    if (gameOrientation === 'landscape') {
      setGameAspectRatio('16:9');
    } else if (gameOrientation === 'portrait') {
      setGameAspectRatio('9:16');
    }
    
    navigate('/development');
  };

  // 处理跳转到游戏库
  const handleGoToGameLibrary = () => {
    navigate('/select');
  };

  // 处理选项选择和步骤切换
  const handleOptionSelect = (option: any) => {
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
    
    // 根据选择更新吉祥物消息和步骤
    let message = '';
    if (currentStep === 'initial') {
      if (option.id === 'new') {
        message = '太棒了！让我们从零开始创造你的专属游戏吧！✨';
        setCurrentStep('gameOrientation');
      } else {
        message = '好的！让我们继续完善你之前的游戏作品～';
        setCurrentStep('recentGames');
      }
    } else if (currentStep === 'gameOrientation') {
      message = `选择了${option.name}！接下来选择你想要的游戏类型吧～`;
      setCurrentStep('gameType');
    } else if (currentStep === 'gameType') {
      message = `选择了${option.name}！这个类型很有趣呢，接下来选择你喜欢的风格吧～`;
      setCurrentStep('gameStyle');
    } else if (currentStep === 'gameStyle') {
      message = `${option.name}很棒！最后选择一下游戏的操作方式吧～`;
      setCurrentStep('gameControl');
    } else if (currentStep === 'gameControl') {
      // 根据操作方式给出不同的消息
      if (option.id === 'keyboard') {
        message = `选择了${option.name}！键盘操作很经典呢，适合各种游戏类型～`;
      } else if (option.id === 'mouse') {
        message = `选择了${option.name}！鼠标操作很直观，点击就能玩～`;
      } else if (option.id === 'touch') {
        message = `选择了${option.name}！触屏操作很方便，适合移动设备～`;
      } else if (option.id === 'mixed') {
        message = `选择了${option.name}！混合操作很灵活，可以适应不同场景～`;
      } else {
        message = `选择了${option.name}！你的想法很独特呢～`;
      }
      // 操作选择完成后，配置就完成了，不需要再跳转到下一步
    }
    setMascotMessage(message);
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
      <div className="flex-1 flex overflow-hidden gap-6 p-6">
        {/* 左侧吉祥物区域 - 占1/3宽度 */}
        <div className="w-1/3 flex-shrink-0">
          <FixedMascotPanel 
            message={mascotMessage}
            onMessageChange={setMascotMessage}
          />
        </div>
        
        {/* 分隔线 */}
        <div className="w-0.5 bg-secondary/30 self-stretch"></div>
        
        {/* 右侧配置区域 - 占2/3宽度 */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          {/* 页面标题 */}
          <ConfigPageHeader 
            onStartDevelopment={handleStartDevelopment}
            isConfigComplete={false}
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
      </div>
    </div>
  );
};
