/**
 * 气泡组件展示页面
 * 单一职责：展示新设计的消息气泡样式和动效
 * 用途：开发时预览组件效果
 */
import React, { useState, useEffect } from 'react';
import { 
  ProcessBubble, 
  ProcessBubbleCollapsed,
  CompleteBubble, 
  ErrorBubble 
} from './index';

export const BubbleShowcase: React.FC = () => {
  const [processProgress, setProcessProgress] = useState(0);
  const [isProcessActive, setIsProcessActive] = useState(true);
  const [showCollapsed, setShowCollapsed] = useState(false);
  const [showComplete, setShowComplete] = useState(false);
  
  // 模拟进度自动增长
  useEffect(() => {
    if (processProgress < 100) {
      const timer = setTimeout(() => {
        setProcessProgress(prev => Math.min(prev + 5, 100));
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [processProgress]);
  
  // 模拟完成流程
  const handleSimulateComplete = () => {
    setIsProcessActive(false);
    setShowCollapsed(true);
    
    setTimeout(() => {
      setShowCollapsed(false);
      setShowComplete(true);
    }, 300);
  };
  
  // 重置演示
  const handleReset = () => {
    setProcessProgress(0);
    setIsProcessActive(true);
    setShowCollapsed(false);
    setShowComplete(false);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* 标题 */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-gray-800">
            新版消息气泡展示
          </h1>
          <p className="text-gray-600">
            ProcessBubble · CompleteBubble · ErrorBubble
          </p>
        </div>
        
        {/* 控制面板 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-blue-200">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-800">演示控制</h3>
              <p className="text-sm text-gray-500">
                当前进度: {processProgress}%
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSimulateComplete}
                className="px-4 py-2 bg-gradient-to-r from-emerald-400 to-cyan-500 text-white rounded-xl font-medium shadow-md hover:shadow-lg transition-all active:scale-95"
                disabled={showComplete}
              >
                模拟完成
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all active:scale-95"
              >
                重置
              </button>
            </div>
          </div>
        </div>
        
        {/* 示例容器 */}
        <div className="space-y-12">
          {/* 1. ProcessBubble - 进行中气泡 */}
          <section className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                1️⃣ ProcessBubble
              </h2>
              <p className="text-gray-600">
                进行中气泡 · 弱化存在感 · 细进度条 + Shimmer 动效
              </p>
            </div>
            
            <div className="space-y-6">
              {/* 动态进度示例 */}
              {!showComplete && (
                <div className="bg-gray-50 rounded-xl p-6">
                  <p className="text-sm text-gray-600 mb-4">
                    <strong>动态进度示例</strong> - 自动更新内容和进度
                  </p>
                  <ProcessBubble
                    content={
                      processProgress < 20 ? "我理解了，你想创建一个跳跃游戏..." :
                      processProgress < 40 ? "正在设计游戏场景和角色..." :
                      processProgress < 60 ? "正在编写游戏逻辑代码..." :
                      processProgress < 80 ? "正在生成游戏素材..." :
                      "正在打包游戏文件..."
                    }
                    progress={processProgress}
                    isActive={isProcessActive}
                  />
                </div>
              )}
              
              {/* 收起态示例 */}
              {showCollapsed && (
                <div className="bg-gray-50 rounded-xl p-6">
                  <p className="text-sm text-gray-600 mb-4">
                    <strong>收起态示例</strong> - 完成时折叠为薄条
                  </p>
                  <ProcessBubbleCollapsed />
                </div>
              )}
              
              {/* 静态示例 */}
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-sm text-gray-600 mb-4">
                  <strong>静态示例 1</strong> - 低进度（15%）
                </p>
                <ProcessBubble
                  content="正在分析你的需求..."
                  progress={15}
                  isActive={true}
                />
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-sm text-gray-600 mb-4">
                  <strong>静态示例 2</strong> - 中等进度（50%）
                </p>
                <ProcessBubble
                  content="正在生成游戏代码，已完成一半！"
                  progress={50}
                  isActive={true}
                />
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-sm text-gray-600 mb-4">
                  <strong>静态示例 3</strong> - 高进度（90%）
                </p>
                <ProcessBubble
                  content="马上就好，正在最后打包..."
                  progress={90}
                  isActive={true}
                />
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-sm text-gray-600 mb-4">
                  <strong>静态示例 4</strong> - 非活动状态（无 Shimmer）
                </p>
                <ProcessBubble
                  content="等待中...暂停了一会儿"
                  progress={60}
                  isActive={false}
                />
              </div>
            </div>
          </section>
          
          {/* 2. CompleteBubble - 完成气泡 */}
          <section className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                2️⃣ CompleteBubble
              </h2>
              <p className="text-gray-600">
                完成气泡 · 强化高亮 · 渐变描边 + 彩屑动效
              </p>
            </div>
            
            <div className="space-y-6">
              {/* 动态完成示例 */}
              {showComplete && (
                <div className="bg-gradient-to-br from-emerald-50 to-cyan-50 rounded-xl p-6">
                  <p className="text-sm text-emerald-700 mb-4 font-medium">
                    <strong>✨ 动态完成示例</strong> - 带入场动效和彩屑
                  </p>
                  <CompleteBubble
                    content="太棒了！你的跳跃游戏已经创建完成，快来试玩吧！🎮"
                    showConfetti={true}
                  />
                </div>
              )}
              
              {/* 静态示例 */}
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-sm text-gray-600 mb-4">
                  <strong>静态示例 1</strong> - 标准完成提示
                </p>
                <CompleteBubble
                  content="游戏创建成功！现在可以开始玩啦！🎉"
                  showConfetti={false}
                />
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-sm text-gray-600 mb-4">
                  <strong>静态示例 2</strong> - 较长文本
                </p>
                <CompleteBubble
                  content="完成！我已经为你创建了一个超级有趣的小猫跳跃游戏，里面有可爱的小猫角色、各种障碍物和奖励道具，快去右侧预览区试玩吧！"
                  showConfetti={false}
                />
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-sm text-gray-600 mb-4">
                  <strong>静态示例 3</strong> - 简短提示
                </p>
                <CompleteBubble
                  content="搞定！✨"
                  showConfetti={false}
                />
              </div>
            </div>
          </section>
          
          {/* 3. ErrorBubble - 错误气泡 */}
          <section className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                3️⃣ ErrorBubble
              </h2>
              <p className="text-gray-600">
                错误气泡 · 红色主题 · 包含重试按钮
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-sm text-gray-600 mb-4">
                  <strong>示例 1</strong> - 带错误码和重试按钮
                </p>
                <ErrorBubble
                  content="AI 服务暂时不可用，请稍后重试"
                  code={2001}
                  onRetry={() => alert('重试功能')}
                />
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-sm text-gray-600 mb-4">
                  <strong>示例 2</strong> - 无错误码
                </p>
                <ErrorBubble
                  content="网络连接失败，请检查你的网络设置"
                  onRetry={() => alert('重试功能')}
                />
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-sm text-gray-600 mb-4">
                  <strong>示例 3</strong> - 不带重试按钮
                </p>
                <ErrorBubble
                  content="抱歉，这个功能暂时不支持"
                />
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <p className="text-sm text-gray-600 mb-4">
                  <strong>示例 4</strong> - 较长错误信息
                </p>
                <ErrorBubble
                  content="生成游戏时遇到了问题：无法解析你的需求描述，请尝试更详细地描述你想要创建的游戏类型、玩法和风格"
                  code={4001}
                  onRetry={() => alert('重试功能')}
                />
              </div>
            </div>
          </section>
          
          {/* 设计说明 */}
          <section className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg p-8 border-2 border-purple-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              🎨 设计要点
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-3xl mb-2">⚙️</div>
                <h3 className="font-bold text-gray-800 mb-2">ProcessBubble</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 浅色背景，降低对比</li>
                  <li>• 细进度条 + Shimmer</li>
                  <li>• 小字号，弱化存在感</li>
                  <li>• 齿轮图标表示"在忙"</li>
                </ul>
              </div>
              
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-3xl mb-2">🏆</div>
                <h3 className="font-bold text-gray-800 mb-2">CompleteBubble</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 渐变描边，高对比</li>
                  <li>• 明显阴影，凸显重要性</li>
                  <li>• 入场动效 + 彩屑</li>
                  <li>• 奖杯图标表示"成功"</li>
                </ul>
              </div>
              
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="text-3xl mb-2">⚠️</div>
                <h3 className="font-bold text-gray-800 mb-2">ErrorBubble</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 红色系，表示异常</li>
                  <li>• 显示错误码</li>
                  <li>• 可选重试按钮</li>
                  <li>• 警告图标表示"出错"</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
        
        {/* 页脚 */}
        <div className="text-center text-gray-500 text-sm py-4">
          <p>💡 提示：查看 <code className="bg-gray-100 px-2 py-1 rounded">USAGE.md</code> 了解详细使用说明</p>
        </div>
      </div>
    </div>
  );
};

