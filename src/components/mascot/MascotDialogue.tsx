/**
 * 吉祥物对话气泡组件
 * 单一职责：渲染吉祥物的对话气泡
 */
import React from 'react';

interface MascotDialogueProps {
  message: string;
  className?: string;
}

export const MascotDialogue: React.FC<MascotDialogueProps> = ({ 
  message, 
  className = '' 
}) => {
  if (!message) return null;

  return (
    <div className={`absolute top-0 right-0 -translate-y-full mb-6 bg-white rounded-3xl px-8 py-6 border-4 border-purple-300 min-w-[200px] max-w-[400px] text-center whitespace-pre-wrap z-10 pointer-events-none ${className}`}>
      <p className="text-xl font-bold text-gray-800 leading-relaxed font-rounded">
        {message}
      </p>
      
      {/* 对话框尾巴 */}
      <div className="absolute bottom-0 left-4 translate-y-full">
        <div className="absolute w-0 h-0" style={{
          borderLeft: '14px solid transparent',
          borderRight: '14px solid transparent',
          borderTop: '18px solid #D8B4FE'
        }}></div>
        <div className="absolute w-0 h-0" style={{
          left: '2px',
          top: '-2px',
          borderLeft: '12px solid transparent',
          borderRight: '12px solid transparent',
          borderTop: '16px solid white'
        }}></div>
      </div>
    </div>
  );
};
