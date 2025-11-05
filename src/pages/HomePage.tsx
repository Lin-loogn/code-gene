/**
 * 首页组件
 * 单一职责：组织首页布局和处理路由跳转逻辑
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FloatingBubbles, 
  PageTitle, 
  OptionsList,
  OptionCardData
} from '@/components/home';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  // 三个主要选项的配置 - 优化后的颜色和文案
  const options: OptionCardData[] = [
    {
      id: 'play',
      title: '玩玩我做的游戏',
      subtitle: '体验自己的创作成果',
      color: 'from-purple-400 to-pink-400',
      bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50',
      borderColor: 'border-purple-300',
      onClick: () => navigate('/select'),
      emoji: '🎮',
    },
    {
      id: 'create',
      title: '开始新创作',
      subtitle: '让想象力变成现实',
      color: 'from-orange-400 to-pink-400',
      bgColor: 'bg-gradient-to-br from-orange-50 to-pink-50',
      borderColor: 'border-orange-300',
      onClick: () => navigate('/development'),
      emoji: '✨',
    },
    {
      id: 'explore',
      title: '探索其他小伙伴的游戏',
      subtitle: '发现更多精彩作品',
      color: 'from-gray-400 to-blue-400',
      bgColor: 'bg-gradient-to-br from-gray-100 to-blue-100',
      borderColor: 'border-gray-300',
      onClick: () => {},
      disabled: true,
      emoji: '🌍',
    },
  ];

  return (
    <div className="relative flex flex-col min-h-screen overflow-y-auto overflow-x-hidden bg-gradient-to-br from-sky-50 via-blue-50 to-pink-50 homepage-scrollbar">
      {/* 背景装饰 */}
      <FloatingBubbles />
      
      {/* 额外的背景装饰元素 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {/* 柔光圆形装饰 */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-to-br from-cyan-200 to-blue-200 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* 主内容区域 - 吉祥物由全局 GlobalMascot 渲染在页面中央 */}
      <div className="flex-1 flex flex-col justify-center items-center relative z-10 pb-16">
        {/* 标题和选项的容器 - 靠近底部，标题在按钮上方 */}
        <div className="w-full max-w-2xl px-4 mt-auto mb-8">
          {/* 标题 - 位于按钮上方，间距80px */}
          <div style={{ marginBottom: '80px' }}>
            <PageTitle 
              title="代码游戏智能体" 
              subtitle="嘿，小小创作者～今天想玩点什么？" 
            />
          </div>

          {/* 选项列表 */}
          <OptionsList options={options} />
        </div>
      </div>
    </div>
  );
};
