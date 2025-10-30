/**
 * 配置面板组件
 * 单一职责：展示配置问题框，处理配置流程
 */
import React from 'react';
import { ConfigQuestion } from './ConfigQuestion';
import { ConfigStep } from '@/types/config';

interface ConfigPanelProps {
  currentStep: ConfigStep;
  selectedOptions: Record<string, any>;
  onOptionSelect: (option: { id: string; name: string }) => void;
  onBack: () => void;
  onStartDevelopment: () => void;
  onGoToGameLibrary: () => void;
}

export const ConfigPanel: React.FC<ConfigPanelProps> = ({
  currentStep,
  selectedOptions,
  onOptionSelect,
  onBack,
  onStartDevelopment,
  onGoToGameLibrary,
}) => {
  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border-4 border-white/50 w-[750px] h-[700px] flex flex-col relative">
        <ConfigQuestion
          currentStep={currentStep}
          selectedOptions={selectedOptions}
          onOptionSelect={onOptionSelect}
          onBack={onBack}
          onStartDevelopment={onStartDevelopment}
          onGoToGameLibrary={onGoToGameLibrary}
        />
      </div>
    </div>
  );
};
