/**
 * 开发前配置页面
 * 单一职责：游戏开发前的配置界面，整合吉祥物和配置面板
 */
import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { FixedMascotPanel } from '@/components/mascot';
import { ConfigPanel } from '@/components/config';
import { ConfigStep } from '@/components/config/types';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export const DevelopmentConfigPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<ConfigStep>('initial');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, any>>({});
  const [mascotMessage, setMascotMessage] = useState('');

  const handleStartDevelopment = () => {
    navigate('/development');
  };

  const handleGoToGameLibrary = () => {
    navigate('/select');
  };

  const handleOptionSelect = (option: any) => {
    setSelectedOptions(prev => ({ ...prev, [currentStep]: option }));
    
    // 根据选择更新吉祥物消息
    let message = '';
    if (currentStep === 'initial') {
      if (option.id === 'new') {
        message = '太棒了！让我们从零开始创造你的专属游戏吧！✨';
        setCurrentStep('gameType');
      } else {
        message = '好的！让我们继续完善你之前的游戏作品～';
        setCurrentStep('recentGames');
      }
    } else if (currentStep === 'gameType') {
      message = `选择了${option.name}！这个类型很有趣呢，接下来选择你喜欢的风格吧～`;
      setCurrentStep('gameStyle');
    } else if (currentStep === 'gameStyle') {
      message = `${option.name}很棒！最后选择一下游戏的操作方式吧～`;
      setCurrentStep('gameControl');
    }
    setMascotMessage(message);
  };

  const handleBack = () => {
    if (currentStep === 'gameType') {
      setCurrentStep('initial');
    } else if (currentStep === 'gameStyle') {
      setCurrentStep('gameType');
    } else if (currentStep === 'gameControl') {
      setCurrentStep('gameStyle');
    } else if (currentStep === 'recentGames') {
      setCurrentStep('initial');
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-light">
      {/* 头部导航栏 */}
      <Header />
      
      {/* 主内容区 */}
      <div className="flex-1 flex overflow-hidden gap-6 p-6">
        {/* 左侧吉祥物区域 - 占1/3宽度 */}
        <div className="w-1/3 flex-shrink-0">
          <FixedMascotPanel 
            message={mascotMessage}
            onMessageChange={setMascotMessage}
          />
        </div>
        
        {/* 分隔线 */}
        <div className="w-0.5 bg-secondary/30 self-stretch"></div>
        
        {/* 右侧配置区域 - 占2/3宽度 */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          {/* 页面标题 */}
          <div className="flex-shrink-0 mb-6 mt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 mb-4">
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
              
              {/* 直接开始按钮 - 与标题对齐 */}
              <button
                onClick={handleStartDevelopment}
                className="px-8 py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold text-lg rounded-3xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 transition-all duration-300 flex items-center gap-3"
              >
                <Sparkles className="w-6 h-6" />
                <div className="text-left">
                  <div>直接开始</div>
                  <div className="text-sm font-normal opacity-90">跳过选项，以默认配置开始游戏开发</div>
                </div>
              </button>
            </div>
          </div>
          
          {/* 配置面板 */}
          <ConfigPanel
            currentStep={currentStep}
            selectedOptions={selectedOptions}
            onOptionSelect={handleOptionSelect}
            onBack={handleBack}
            onStartDevelopment={handleStartDevelopment}
            onGoToGameLibrary={handleGoToGameLibrary}
          />

        </div>
      </div>
    </div>
  );
};
