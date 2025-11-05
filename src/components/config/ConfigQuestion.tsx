/**
 * 配置问题组件
 * 单一职责：展示问题和选项，处理用户选择
 */
import React from 'react';
import { ArrowLeft, MousePointer2 } from 'lucide-react';
import { ConfigOption, ConfigStep } from '@/types/config';
import { ConfigOptionButton } from './ConfigOptionButton';
import { getQuestionData } from '@/utils/questionData';

interface ConfigQuestionProps {
  currentStep: ConfigStep;
  selectedOptions: Record<string, any>;
  onOptionSelect: (option: ConfigOption) => void;
  onBack: () => void;
  onStartDevelopment: () => void;
  onGoToGameLibrary: () => void;
}

export const ConfigQuestion: React.FC<ConfigQuestionProps> = ({
  currentStep,
  selectedOptions,
  onOptionSelect,
  onBack,
  onStartDevelopment,
  onGoToGameLibrary,
}) => {
  const question = getQuestionData(currentStep);

  return (
    <div className="flex-1 flex flex-col relative w-full min-h-0">
      {/* 返回按钮 - 固定在左上角 */}
      {currentStep !== 'initial' && (
        <button
          onClick={onBack}
          className="absolute top-0 left-0 z-10 flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">返回上一步</span>
        </button>
      )}

      {/* 框的头部 - 固定 */}
      <div className="flex-shrink-0 p-8 pb-4">
        {/* 问题标题 - 统一高度 */}
        <div className="h-16 flex items-center justify-center">
          <h2 className="text-2xl font-bold text-gray-800 text-center">
            {question.title}
          </h2>
        </div>
      </div>

      {/* 框的内容区域 - 可滚动，占满宽度 */}
      <div className="flex-1 overflow-y-auto px-8 pb-8 min-h-0">
        {/* 选项列表 */}
        <div className="space-y-4">
          {question.options.map((option) => (
            <ConfigOptionButton
              key={option.id}
              option={option}
              isSelected={selectedOptions[currentStep]?.id === option.id}
              onClick={() => onOptionSelect(option)}
            />
          ))}
        </div>
      </div>

      {/* recentGames步骤的查看更多按钮 */}
      {currentStep === 'recentGames' && (
        <div className="absolute bottom-6 right-6">
          <button
            onClick={onGoToGameLibrary}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
          >
            <MousePointer2 className="w-5 h-5" />
            查看更多
          </button>
        </div>
      )}
    </div>
  );
};
