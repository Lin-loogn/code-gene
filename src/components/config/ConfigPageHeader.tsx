/**
 * 配置页面头部组件
 * 单一职责：展示配置页面的标题和快捷操作按钮
 */
import React from 'react';
import { Sparkles, Gamepad2 } from 'lucide-react';
import { ConfigStep } from '@/types';

interface ConfigPageHeaderProps {
  onStartDevelopment: () => void;
  currentStep?: ConfigStep;
  selectedOptions?: Record<string, any>;
}

export const ConfigPageHeader: React.FC<ConfigPageHeaderProps> = ({ 
  onStartDevelopment,
  currentStep = 'initial',
  selectedOptions = {}
}) => {
  // 判断是否为最后一步且已选择：只有选择了最后一个选项（gameControl）才显示"立刻开始"
  const isLastStepSelected = selectedOptions['gameControl'] !== undefined;
  
  return (
    <div className="flex-shrink-0 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              开发前配置
            </h1>
            <p className="text-gray-600 text-lg mt-2">配置你的游戏开发环境，准备开始创作</p>
          </div>
        </div>
        
        {/* 开始按钮 - 根据步骤显示不同的按钮 */}
        {isLastStepSelected ? (
          <button
            onClick={onStartDevelopment}
            className="px-8 py-4 text-white font-bold text-lg rounded-3xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-300 flex items-center gap-3 bg-gradient-to-r from-green-400 to-blue-500"
            style={{ width: '340px', height: '80px' }}
          >
            <Gamepad2 className="w-6 h-6 flex-shrink-0" />
            <div className="text-center flex-1">
              <div>立刻开始</div>
              <div className="text-xs font-normal opacity-90 whitespace-nowrap">
                配置完成，开始游戏开发
              </div>
            </div>
          </button>
        ) : (
          <button
            onClick={onStartDevelopment}
            className="px-8 py-4 text-white font-bold text-lg rounded-3xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-300 flex items-center gap-3 bg-gradient-to-r from-orange-400 to-pink-500"
            style={{ width: '340px', height: '80px' }}
          >
            <Sparkles className="w-6 h-6 flex-shrink-0" />
            <div className="text-center flex-1">
              <div>直接开始</div>
              <div className="text-xs font-normal opacity-90 whitespace-nowrap">
                跳过选项，以默认配置开始
              </div>
            </div>
          </button>
        )}
      </div>
      {/* 分隔线 */}
      <div className="mt-6 border-t border-gray-200"></div>
    </div>
  );
};

