/**
 * 配置选项按钮组件
 * 单一职责：展示单个配置选项，处理点击事件
 */
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ConfigOption } from '@/types/config';

interface ConfigOptionButtonProps {
  option: ConfigOption;
  isSelected: boolean;
  onClick: () => void;
}

export const ConfigOptionButton: React.FC<ConfigOptionButtonProps> = ({
  option,
  isSelected,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`w-full p-4 rounded-2xl border-2 transition-all duration-300 text-left group ${
        isSelected 
          ? 'bg-gradient-to-r from-blue-200 to-cyan-200 border-blue-400' 
          : 'bg-gradient-to-r from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 border-transparent hover:border-blue-300'
      }`}
    >
      <div className="flex items-center gap-4">
        {/* 空心圆圈 */}
        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
          isSelected 
            ? 'border-blue-500' 
            : 'border-blue-400 group-hover:border-blue-500'
        }`}>
          <div className={`w-3 h-3 rounded-full bg-blue-400 transition-opacity ${
            isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}></div>
        </div>
        
        {/* 选项内容 */}
        <div className="flex items-center gap-3 flex-1">
          <span className="text-2xl">{option.emoji}</span>
          <div>
            <div className="font-semibold text-gray-800 text-lg">{option.name}</div>
            {option.description && (
              <div className="text-gray-600 text-sm mt-1">{option.description}</div>
            )}
            {option.lastEdit && (
              <div className="text-gray-500 text-sm mt-1">上次编辑：{option.lastEdit}</div>
            )}
          </div>
        </div>

        {/* 箭头图标 */}
        <ArrowRight className={`w-5 h-5 transition-colors ${
          isSelected ? 'text-blue-500' : 'text-gray-400 group-hover:text-blue-500'
        }`} />
      </div>
    </button>
  );
};
