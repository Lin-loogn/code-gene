/**
 * 吉祥物面板组件
 * 单一职责：展示吉祥物和对话气泡
 */
import React, { useState, useEffect } from 'react';
// 使用新的吉祥物图片路径
const mascotImage = '/src/assets/images/vup/Default/Happy/1/循环A_000_125.png';

interface MascotPanelProps {
  message?: string;
  onMessageChange?: (message: string) => void;
}

export const MascotPanel: React.FC<MascotPanelProps> = ({ 
  message, 
  onMessageChange 
}) => {
  const [currentMessage, setCurrentMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // 预设的吉祥物对话内容
  const mascotMessages = [
    '欢迎来到游戏库！🎮 这里有你创建的所有游戏哦～',
    '点击"我的游戏"可以看到你自己做的游戏呢！✨',
    '系统游戏里有很多有趣的模板可以参考哦～',
    '想要编辑游戏吗？点击游戏卡片上的编辑按钮就可以啦！',
    '记得定期保存你的作品哦～💾',
    '需要帮助的话，随时问我吧！😊',
    '每个游戏都可以分享给朋友们一起玩呢！🎉',
    '删除游戏前要小心哦，确认好了再点击！⚠️',
    '游戏开发很有趣吧？继续加油！💪',
    '有什么新的游戏想法吗？告诉我吧！🤔'
  ];

  // 处理外部传入的消息
  useEffect(() => {
    if (message && message !== currentMessage) {
      setCurrentMessage(message);
    }
  }, [message]);

  // 定时随机说话
  useEffect(() => {
    const interval = setInterval(() => {
      if (!message) { // 只有在没有外部消息时才自动说话
        const randomMessage = mascotMessages[Math.floor(Math.random() * mascotMessages.length)];
        setIsTyping(true);
        setCurrentMessage(randomMessage);
        
        // 模拟打字效果
        setTimeout(() => {
          setIsTyping(false);
          onMessageChange?.(randomMessage);
        }, 1000);
      }
    }, 8000); // 每8秒说一句话

    return () => clearInterval(interval);
  }, [message, onMessageChange]);

  return (
    <div className="relative h-full w-full">
      {/* 吉祥物图片 - 绝对定位在中心 */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="w-[300px] h-[300px] rounded-3xl overflow-hidden">
          <img 
            src={mascotImage} 
            alt="吉祥物" 
            className="w-full h-full object-contain"
            draggable={false}
            onError={(e) => {
              console.warn('吉祥物图片加载失败，使用默认图片');
              e.currentTarget.src = '/src/assets/images/vpet.png';
            }}
          />
        </div>
      </div>

      {/* 对话气泡 - 绝对定位在吉祥物上方，紧贴 */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-full max-w-xs z-10" style={{ bottom: 'calc(50% + 150px + 20px)' }}>
        <div className="bg-white rounded-2xl p-4 shadow-lg border-2 border-cyan-400 min-h-[80px] flex items-center justify-center">
          <div className="text-center">
            {isTyping ? (
              <div className="flex items-center justify-center space-x-1">
                <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce delay-200"></div>
              </div>
            ) : (
              <p className="text-xl font-kids font-medium text-dark leading-relaxed">
                {currentMessage || '你好！我是你的游戏小助手～'}
              </p>
            )}
          </div>
        </div>
        {/* 气泡尾巴 */}
        <div className="absolute -bottom-2 left-8 w-4 h-4 bg-white border-r-2 border-b-2 border-cyan-400 transform rotate-45"></div>
      </div>

      {/* 装饰元素 - 固定位置 */}
      <div className="absolute top-4 right-4 w-8 h-8 bg-yellow-300 rounded-full animate-bounce opacity-70"></div>
      <div className="absolute top-8 right-8 w-4 h-4 bg-pink-300 rounded-full animate-pulse opacity-60"></div>
      <div className="absolute bottom-20 left-4 w-6 h-6 bg-green-300 rounded-full animate-bounce delay-1000 opacity-50"></div>
    </div>
  );
};
