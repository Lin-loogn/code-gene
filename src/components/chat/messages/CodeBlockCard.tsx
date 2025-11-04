/**
 * 代码片段卡片组件
 * 单一职责：展示代码片段（可折叠）
 */
import React, { useState } from 'react';
import { Code, ChevronDown, ChevronUp, Copy } from 'lucide-react';

interface CodeBlockCardProps {
  language: string;
  code: string;
  description?: string;
}

export const CodeBlockCard: React.FC<CodeBlockCardProps> = ({ 
  language, 
  code, 
  description 
}) => {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      {/* 头部 */}
      <div 
        className="flex items-center justify-between px-4 py-2 bg-gray-100 cursor-pointer hover:bg-gray-150 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-2">
          <Code className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">
            {description || `${language} 代码片段`}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          {!expanded && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleCopy();
              }}
              className="flex items-center gap-1 px-2 py-1 text-xs text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded transition-colors"
            >
              <Copy className="w-3 h-3" />
              <span>{copied ? '已复制' : '复制'}</span>
            </button>
          )}
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-gray-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-600" />
          )}
        </div>
      </div>
      
      {/* 代码内容（展开时显示） */}
      {expanded && (
        <div className="relative">
          <pre className="p-4 text-xs font-mono text-gray-800 overflow-x-auto bg-white">
            <code>{code}</code>
          </pre>
          
          <button
            onClick={handleCopy}
            className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors"
          >
            <Copy className="w-3 h-3" />
            <span>{copied ? '已复制' : '复制'}</span>
          </button>
        </div>
      )}
    </div>
  );
};

