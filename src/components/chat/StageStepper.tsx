/**
 * 阶段步骤器组件
 * 单一职责：展示5个流水线阶段，不显示数字
 */
import React from 'react';
import { Check } from 'lucide-react';

interface StageStepperProps {
  progress: number; // 0-100
  status?: 'working' | 'complete' | 'error';
}

// 5个阶段定义
const STAGES = [
  { id: 1, emoji: '🧠', label: '理解', range: [0, 10] },
  { id: 2, emoji: '🎨', label: '设计', range: [10, 40] },
  { id: 3, emoji: '🧩', label: '逻辑', range: [40, 70] },
  { id: 4, emoji: '📦', label: '打包', range: [70, 95] },
  { id: 5, emoji: '✅', label: '完成', range: [95, 100] },
];

export const StageStepper: React.FC<StageStepperProps> = ({ progress, status }) => {
  // 计算当前阶段
  const getCurrentStage = () => {
    if (status === 'complete') return 6; // 全部完成
    for (let i = 0; i < STAGES.length; i++) {
      const [min, max] = STAGES[i].range;
      if (progress >= min && progress < max) {
        return i + 1;
      }
    }
    return 5;
  };
  
  const currentStage = getCurrentStage();
  
  return (
    <div className="flex items-center justify-between gap-2 px-4">
      {STAGES.map((stage, index) => {
        const stageNum = index + 1;
        const isCompleted = currentStage > stageNum;
        const isCurrent = currentStage === stageNum;
        const isError = status === 'error' && isCurrent;
        
        return (
          <React.Fragment key={stage.id}>
            {/* 阶段节点 */}
            <div className="flex flex-col items-center gap-1">
              <div
                className={`
                  relative w-10 h-10 rounded-full flex items-center justify-center text-lg
                  transition-all duration-300
                  ${isCompleted 
                    ? 'bg-blue-500 text-white shadow-md' 
                    : isCurrent && !isError
                      ? 'bg-white border-2 border-blue-500 text-blue-600 shadow-lg animate-pulse'
                      : isError
                        ? 'bg-red-100 border-2 border-red-500 text-red-600 animate-shake'
                        : 'bg-gray-100 border-2 border-gray-300 text-gray-400'
                  }
                `}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" strokeWidth={3} />
                ) : (
                  <span>{stage.emoji}</span>
                )}
                
                {/* 当前阶段的脉冲光环 */}
                {isCurrent && !isError && (
                  <span className="absolute inset-0 rounded-full border-2 border-blue-400 animate-ping opacity-75" />
                )}
              </div>
              
              {/* 阶段标签 */}
              <span 
                className={`
                  text-xs font-medium transition-colors
                  ${isCompleted || isCurrent ? 'text-gray-700' : 'text-gray-400'}
                `}
              >
                {stage.label}
              </span>
            </div>
            
            {/* 连接线 */}
            {index < STAGES.length - 1 && (
              <div className="flex-1 h-0.5 bg-gray-200 relative">
                <div
                  className={`
                    absolute inset-0 transition-all duration-300
                    ${isCompleted ? 'bg-blue-500' : 'bg-transparent'}
                  `}
                />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

