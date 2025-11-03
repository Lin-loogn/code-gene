/**
 * 编辑配置覆盖层组件
 * 单一职责：在游戏开发页面上方显示修改开发配置部分
 */
import React, { useState, useEffect } from 'react';
import { EditConfigPageHeader } from './EditConfigPageHeader';
import { ConfigPanel } from './ConfigPanel';
import { ConfigStep } from '@/types';
import { useDevelopmentConfigStore } from '@/store/useDevelopmentConfigStore';
import { useUIStore } from '@/store/useUIStore';
import { DevelopmentConfig } from '@/types';
import { getQuestionData } from '@/utils/questionData';

// 编辑配置时只显示的步骤（不包含initial）
const EDIT_CONFIG_STEPS: ConfigStep[] = ['gameOrientation', 'gameType', 'gameStyle', 'gameControl'];

interface EditConfigOverlayProps {
  onClose: () => void;
}

export const EditConfigOverlay: React.FC<EditConfigOverlayProps> = ({ onClose }) => {
  const { config, updateConfig, setConfig } = useDevelopmentConfigStore();
  const { setGameAspectRatio } = useUIStore();
  const [currentStep, setCurrentStep] = useState<ConfigStep>('gameOrientation');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, any>>({});
  const [originalConfig, setOriginalConfig] = useState<DevelopmentConfig | null>(null);
  
  // 初始化：从当前配置加载已选项
  useEffect(() => {
    if (config) {
      // 保存原始配置用于取消
      setOriginalConfig(config);
      
      // 根据当前配置设置已选项
      const initialOptions: Record<string, any> = {};
      
      // 为每个步骤找到对应的选项
      EDIT_CONFIG_STEPS.forEach(step => {
        const questionData = getQuestionData(step);
        let optionId: string | undefined;
        
        if (step === 'gameOrientation') {
          optionId = config.gameOrientation;
        } else if (step === 'gameType') {
          optionId = config.gameType;
        } else if (step === 'gameStyle') {
          optionId = config.gameStyle;
        } else if (step === 'gameControl') {
          optionId = config.gameControl;
        }
        
        if (optionId) {
          const option = questionData.options.find(opt => opt.id === optionId);
          if (option) {
            initialOptions[step] = option;
          }
        }
      });
      
      setSelectedOptions(initialOptions);
    }
  }, [config]);
  
  // 处理选项选择
  const handleOptionSelect = (option: { id: string; name: string }) => {
    setSelectedOptions(prev => ({ ...prev, [currentStep]: option }));
    
    // 获取当前步骤的索引
    const currentIndex = EDIT_CONFIG_STEPS.indexOf(currentStep);
    
    // 如果有下一步，跳转到下一步
    if (currentIndex < EDIT_CONFIG_STEPS.length - 1) {
      setCurrentStep(EDIT_CONFIG_STEPS[currentIndex + 1]);
    }
  };
  
  // 处理返回上一步
  const handleBack = () => {
    const currentIndex = EDIT_CONFIG_STEPS.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(EDIT_CONFIG_STEPS[currentIndex - 1]);
    }
  };
  
  // 处理保存
  const handleSave = () => {
    // 应用所有选择的配置
    if (selectedOptions.gameOrientation) {
      updateConfig({ gameOrientation: selectedOptions.gameOrientation.id });
      // 根据游戏方向设置宽高比
      if (selectedOptions.gameOrientation.id === 'landscape') {
        setGameAspectRatio('16:9');
      } else if (selectedOptions.gameOrientation.id === 'portrait') {
        setGameAspectRatio('9:16');
      }
    }
    if (selectedOptions.gameType) {
      updateConfig({ gameType: selectedOptions.gameType.id });
    }
    if (selectedOptions.gameStyle) {
      updateConfig({ gameStyle: selectedOptions.gameStyle.id });
    }
    if (selectedOptions.gameControl) {
      updateConfig({ gameControl: selectedOptions.gameControl.id });
    }
    
    // 关闭覆盖层
    onClose();
  };
  
  // 处理取消
  const handleCancel = () => {
    // 恢复原始配置
    if (originalConfig) {
      setConfig(originalConfig);
    }
    
    // 关闭覆盖层
    onClose();
  };
  
  // 这些函数在编辑模式下不需要，但ConfigPanel需要这些props
  const handleStartDevelopment = () => {};
  const handleGoToGameLibrary = () => {};
  
  return (
    <div 
      className="absolute z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm"
      style={{ 
        top: '72px', // Header高度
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
        <EditConfigPageHeader 
          onCancel={handleCancel}
          onSave={handleSave}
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

