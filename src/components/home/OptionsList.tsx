/**
 * 选项列表组件
 * 单一职责：管理和展示多个选项卡片
 */
import React, { useState } from 'react';
import { OptionCard, OptionCardData } from './OptionCard';

interface OptionsListProps {
  options: OptionCardData[];
  showHint?: boolean;
  hintText?: string;
}

export const OptionsList: React.FC<OptionsListProps> = ({ 
  options,
  showHint = true,
  hintText = '💡 小提示：点击上方选项开始你的游戏之旅吧！'
}) => {
  const [hoveredOption, setHoveredOption] = useState<string | null>(null);

  return (
    <div>
      {/* 选项列表 */}
      <div className="space-y-3 sm:space-y-4 lg:space-y-5">
        {options.map((option, index) => (
          <OptionCard
            key={option.id}
            option={option}
            isHovered={hoveredOption === option.id}
            onHover={setHoveredOption}
            animationDelay={index * 100}
          />
        ))}
      </div>

      {/* 底部提示 */}
      {showHint && (
        <div className="text-center mt-4 sm:mt-6 lg:mt-8">
          <p className="text-gray-500 text-xs sm:text-sm px-4">{hintText}</p>
        </div>
      )}
    </div>
  );
};

