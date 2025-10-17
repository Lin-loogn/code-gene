/**
 * 开发前配置页面
 * 单一职责：游戏开发前的配置界面，提供直接开始按钮
 */
import React from 'react';
import { Header } from '@/components/layout/Header';
import { MascotPanel } from '@/components/mascot';
import { useNavigate } from 'react-router-dom';
import { Settings, Play, Gamepad2, Code, Palette, Music } from 'lucide-react';

export const DevelopmentConfigPage: React.FC = () => {
  const navigate = useNavigate();

  const handleStartDevelopment = () => {
    navigate('/development');
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-light">
      {/* 头部导航栏 */}
      <Header />
      
      {/* 主内容区 */}
      <div className="flex-1 flex overflow-hidden gap-6 p-6">
        {/* 左侧吉祥物区域 - 占1/3宽度 */}
        <div className="w-1/3 flex-shrink-0">
          <MascotPanel 
            message="欢迎来到游戏开发配置页面！在这里你可以设置开发环境，然后开始创作你的游戏作品～"
            onMessageChange={() => {}}
          />
        </div>
        
        {/* 分隔线 */}
        <div className="w-0.5 bg-secondary/30 self-stretch"></div>
        
        {/* 右侧配置区域 - 占2/3宽度 */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* 页面标题 */}
          <div className="flex-shrink-0 mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Settings className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-dark">开发前配置</h1>
                <p className="text-secondary text-lg">配置你的游戏开发环境，准备开始创作</p>
              </div>
            </div>
          </div>
          
          {/* 配置选项区域 */}
          <div className="flex-1 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* 游戏类型配置 */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Gamepad2 className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-dark">游戏类型</h3>
                </div>
                <p className="text-secondary mb-4">选择你想要开发的游戏类型</p>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <input type="radio" name="gameType" value="platform" className="text-primary" />
                    <span className="text-dark">平台跳跃游戏</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <input type="radio" name="gameType" value="puzzle" className="text-primary" />
                    <span className="text-dark">益智解谜游戏</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <input type="radio" name="gameType" value="action" className="text-primary" />
                    <span className="text-dark">动作冒险游戏</span>
                  </label>
                </div>
              </div>

              {/* 开发模式配置 */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Code className="w-5 h-5 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-dark">开发模式</h3>
                </div>
                <p className="text-secondary mb-4">选择你的开发方式</p>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <input type="radio" name="devMode" value="ai" className="text-primary" defaultChecked />
                    <span className="text-dark">AI 辅助开发</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <input type="radio" name="devMode" value="template" className="text-primary" />
                    <span className="text-dark">模板开发</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <input type="radio" name="devMode" value="custom" className="text-primary" />
                    <span className="text-dark">自定义开发</span>
                  </label>
                </div>
              </div>

              {/* 视觉风格配置 */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Palette className="w-5 h-5 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-dark">视觉风格</h3>
                </div>
                <p className="text-secondary mb-4">选择游戏的视觉风格</p>
                <div className="grid grid-cols-3 gap-3">
                  <div className="aspect-square bg-gradient-to-br from-pink-400 to-pink-600 rounded-lg cursor-pointer hover:scale-105 transition-transform border-2 border-transparent hover:border-pink-300"></div>
                  <div className="aspect-square bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg cursor-pointer hover:scale-105 transition-transform border-2 border-transparent hover:border-blue-300"></div>
                  <div className="aspect-square bg-gradient-to-br from-green-400 to-green-600 rounded-lg cursor-pointer hover:scale-105 transition-transform border-2 border-transparent hover:border-green-300"></div>
                  <div className="aspect-square bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg cursor-pointer hover:scale-105 transition-transform border-2 border-transparent hover:border-yellow-300"></div>
                  <div className="aspect-square bg-gradient-to-br from-purple-400 to-purple-600 rounded-lg cursor-pointer hover:scale-105 transition-transform border-2 border-transparent hover:border-purple-300"></div>
                  <div className="aspect-square bg-gradient-to-br from-gray-400 to-gray-600 rounded-lg cursor-pointer hover:scale-105 transition-transform border-2 border-transparent hover:border-gray-300"></div>
                </div>
              </div>

              {/* 音效配置 */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Music className="w-5 h-5 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-dark">音效设置</h3>
                </div>
                <p className="text-secondary mb-4">配置游戏的音效和背景音乐</p>
                <div className="space-y-3">
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-dark">启用背景音乐</span>
                    <input type="checkbox" className="text-primary" defaultChecked />
                  </label>
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-dark">启用音效</span>
                    <input type="checkbox" className="text-primary" defaultChecked />
                  </label>
                  <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-dark">音量控制</span>
                    <input type="range" min="0" max="100" defaultValue="70" className="w-20" />
                  </label>
                </div>
              </div>
            </div>

            {/* 直接开始按钮 */}
            <div className="flex justify-center">
              <button
                onClick={handleStartDevelopment}
                className="
                  flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-primary-600 
                  text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl 
                  transform hover:-translate-y-1 transition-all duration-300
                  hover:from-primary-600 hover:to-primary-700
                "
              >
                <Play className="w-6 h-6" />
                直接开始开发
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
