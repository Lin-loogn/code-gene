/**
 * 编辑配置页面头部组件
 * 单一职责：展示编辑配置页面的标题和操作按钮（取消、保存）
 */
import React from 'react';
import { Sparkles, X, Check } from 'lucide-react';

interface EditConfigPageHeaderProps {
  onCancel: () => void;
  onSave: () => void;
}

export const EditConfigPageHeader: React.FC<EditConfigPageHeaderProps> = ({ 
  onCancel,
  onSave
}) => {
  return (
    <div className="flex-shrink-0 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              修改开发配置
            </h1>
            <p className="text-gray-600 text-lg mt-2">修改你的游戏开发环境配置，获取更好的效果</p>
          </div>
        </div>
        
        {/* 右侧：取消和保存按钮 */}
        <div className="flex items-center gap-3">
          {/* 取消按钮 */}
          <button
            onClick={onCancel}
            className="px-6 py-3 text-white font-bold text-base rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600"
            style={{ width: '160px', height: '56px' }}
          >
            <X className="w-5 h-5 flex-shrink-0" />
            <span>取消</span>
          </button>
          
          {/* 保存按钮 */}
          <button
            onClick={onSave}
            className="px-6 py-3 text-white font-bold text-base rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600"
            style={{ width: '160px', height: '56px' }}
          >
            <Check className="w-5 h-5 flex-shrink-0" />
            <span>保存</span>
          </button>
        </div>
      </div>
      {/* 分隔线 */}
      <div className="mt-6 border-t border-gray-200"></div>
    </div>
  );
};

