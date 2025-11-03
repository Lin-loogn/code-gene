/**
 * 配置覆盖层组件
 * 单一职责：在游戏开发页面上方显示开发配置部分
 */
import React, { useState } from 'react';
import { ConfigPanel, ConfigPageHeader } from './index';
import { ConfigStep } from '@/types';
import { useDevelopmentConfigStore } from '@/store/useDevelopmentConfigStore';
import { useUIStore } from '@/store/useUIStore';
import { GameType, GameStyle, GameOrientation, GameControl } from '@/types';
import { getQuestionData } from '@/utils/questionData';

interface ConfigOverlayProps {
  onClose: () => void;
}

export const ConfigOverlay: React.FC<ConfigOverlayProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState<ConfigStep>('initial');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, any>>({});
  
  // 使用开发配置状态管理
  const { 
    setGameType, 
    setGameStyle, 
    setGameOrientation, 
    setGameControl,
    checkConfigComplete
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
    
    // 关闭配置覆盖层
    onClose();
  };

  // 处理跳转到游戏库（这个功能在覆盖层中可能不需要，但保留以保持组件完整性）
  const handleGoToGameLibrary = () => {
    // 在覆盖层中，可以选择关闭覆盖层或导航到游戏库
    onClose();
  };

  // 处理选项选择和步骤切换
  const handleOptionSelect = (option: { id: string; name: string }) => {
    setSelectedOptions(prev => ({ ...prev, [currentStep]: option }));
    
    // 将选择保存到开发配置store
    if (currentStep === 'gameOrientation') {
      setGameOrientation(option.id as GameOrientation);
      // 根据游戏方向设置宽高比
      if (option.id === 'landscape') {
        setGameAspectRatio('16:9');
      } else if (option.id === 'portrait') {
        setGameAspectRatio('9:16');
      }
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
    <div 
      className="absolute z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm"
      style={{ 
        top: '72px', // Header高度（py-3 * 2 + 内容高度）
        left: 0,
        right: 0,
        bottom: 0
      }}
    >
      <div 
        className="flex-shrink-0 flex flex-col overflow-hidden relative bg-white rounded-3xl shadow-2xl border-4 border-white/50 p-10 max-w-[90vw]"
        style={{ 
          width: '1200px', 
          height: 'calc(100vh - 72px - 2rem)',
          minHeight: '700px'
        }}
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
    </div>
  );
};

