/**
 * 配置问题组件
 * 单一职责：展示问题和选项，处理用户选择
 */
import React from 'react';
import { ArrowLeft, ArrowRight, Gamepad2, MousePointer2 } from 'lucide-react';
import { ConfigOption, ConfigQuestion as ConfigQuestionType, ConfigStep } from './types';
import { ConfigOptionButton } from './ConfigOptionButton';
import { getQuestionData } from './questionData';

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
    <>
      {/* 框的头部 - 固定 */}
      <div className="flex-shrink-0 p-8 pb-4">
        {/* 返回按钮 */}
        {currentStep !== 'initial' && (
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">返回上一步</span>
          </button>
        )}

        {/* 问题标题 - 统一高度 */}
        <div className="h-16 flex items-center justify-center">
          <h2 className="text-2xl font-bold text-gray-800 text-center">
            {question.title}
          </h2>
        </div>
      </div>

      {/* 框的内容区域 - 可滚动 */}
      <div className="flex-1 overflow-y-auto px-8 pb-20">
        {/* 选项列表 */}
        <div className="space-y-4 mb-8">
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

      {/* 固定在框右下角的按钮 */}
      {currentStep === 'gameControl' && (
        <div className="absolute bottom-6 right-6">
          <button
            onClick={onStartDevelopment}
            className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
          >
            <Gamepad2 className="w-5 h-5" />
            立刻开始
          </button>
        </div>
      )}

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
    </>
  );
};
