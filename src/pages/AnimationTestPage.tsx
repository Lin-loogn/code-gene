/**
 * 动画测试页面
 * 用于测试和筛选吉祥物的各种动画效果
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ALL_ANIMATIONS, 
  IDLE_ANIMATIONS,
  DEFAULT_ANIMATIONS,
  WORK_ANIMATIONS,
  MUSIC_ANIMATIONS,
  MOVE_ANIMATIONS,
  TOUCH_HEAD_ANIMATIONS,
  TOUCH_BODY_ANIMATIONS,
  PINCH_ANIMATIONS,
  RAISE_ANIMATIONS,
  SAY_ANIMATIONS,
  SLEEP_ANIMATIONS,
  STARTUP_ANIMATIONS,
  SHUTDOWN_ANIMATIONS,
  GIFT_ANIMATIONS,
  LEVELUP_ANIMATIONS,
  THINK_ANIMATIONS,
  STATE_ANIMATIONS,
  SWITCH_ANIMATIONS,
  BDAY_ANIMATIONS,
} from '@/components/mascot/animations';

// 使用 Vite 的 import.meta.glob 预加载所有动画图片
const mascotImages = import.meta.glob('/src/assets/mascot/**/*.png', { eager: true, import: 'default' }) as Record<string, string>;

// 动画分类
const ANIMATION_CATEGORIES = {
  idle: { name: '待机动画', animations: IDLE_ANIMATIONS, color: 'bg-blue-500' },
  default: { name: '默认待机', animations: DEFAULT_ANIMATIONS, color: 'bg-sky-500' },
  work: { name: '工作动画', animations: WORK_ANIMATIONS, color: 'bg-purple-500' },
  music: { name: '音乐动画', animations: MUSIC_ANIMATIONS, color: 'bg-yellow-500' },
  move: { name: '移动动画', animations: MOVE_ANIMATIONS, color: 'bg-red-500' },
  touchHead: { name: '摸头动画', animations: TOUCH_HEAD_ANIMATIONS, color: 'bg-indigo-500' },
  touchBody: { name: '摸身体动画', animations: TOUCH_BODY_ANIMATIONS, color: 'bg-purple-600' },
  pinch: { name: '捏脸动画', animations: PINCH_ANIMATIONS, color: 'bg-fuchsia-500' },
  raise: { name: '提起动画', animations: RAISE_ANIMATIONS, color: 'bg-amber-500' },
  say: { name: '对话动画', animations: SAY_ANIMATIONS, color: 'bg-teal-500' },
  sleep: { name: '睡眠动画', animations: SLEEP_ANIMATIONS, color: 'bg-cyan-500' },
  startup: { name: '启动动画', animations: STARTUP_ANIMATIONS, color: 'bg-emerald-500' },
  shutdown: { name: '关闭动画', animations: SHUTDOWN_ANIMATIONS, color: 'bg-orange-500' },
  gift: { name: '礼物动画', animations: GIFT_ANIMATIONS, color: 'bg-rose-500' },
  levelup: { name: '升级动画', animations: LEVELUP_ANIMATIONS, color: 'bg-green-500' },
  think: { name: '思考动画', animations: THINK_ANIMATIONS, color: 'bg-violet-500' },
  state: { name: '状态动画', animations: STATE_ANIMATIONS, color: 'bg-lime-500' },
  switch: { name: '切换动画', animations: SWITCH_ANIMATIONS, color: 'bg-amber-500' },
  bday: { name: '生日动画', animations: BDAY_ANIMATIONS, color: 'bg-fuchsia-500' },
};

export const AnimationTestPage: React.FC = () => {
  const navigate = useNavigate();
  
  // 获取第一个待机动画作为初始值
  const firstIdleKey = Object.keys(IDLE_ANIMATIONS)[0] || 'idle';
  
  const [currentAnimationKey, setCurrentAnimationKey] = useState<string>(firstIdleKey);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Record<string, Record<number, string>>>({});
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<keyof typeof ANIMATION_CATEGORIES>('idle');
  const [animationInfo, setAnimationInfo] = useState('');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const currentAnimation = ALL_ANIMATIONS[currentAnimationKey];

  // 预加载动画
  const preloadAnimation = useCallback((animKey: string) => {
    const animation = ALL_ANIMATIONS[animKey];
    if (!animation || loadedImages[animKey]) return;

    const imagesMap: Record<number, string> = {};
    let loadedCount = 0;

    animation.frames.forEach((frame, index) => {
      const imageKey = Object.keys(mascotImages).find(key => 
        key.includes(frame.path)
      );
      
      if (imageKey) {
        imagesMap[index] = mascotImages[imageKey];
        loadedCount++;
      }
    });

    console.log(`[加载] ${animation.displayName}: ${loadedCount}/${animation.frames.length} 帧`);
    
    setLoadedImages(prev => ({
      ...prev,
      [animKey]: imagesMap
    }));

    setAnimationInfo(`${animation.displayName} - ${loadedCount}/${animation.frames.length} 帧加载成功`);
  }, [loadedImages]);

  // 切换动画
  const changeAnimation = useCallback((animKey: string) => {
    setCurrentAnimationKey(animKey);
    setCurrentFrame(0);
    setIsPlaying(true);
    
    if (!loadedImages[animKey]) {
      preloadAnimation(animKey);
    } else {
      const animation = ALL_ANIMATIONS[animKey];
      const loadedCount = Object.keys(loadedImages[animKey]).length;
      setAnimationInfo(`${animation.displayName} - ${loadedCount}/${animation.frames.length} 帧`);
    }
  }, [loadedImages, preloadAnimation]);

  // 初始化：预加载所有动画
  useEffect(() => {
    Object.keys(ALL_ANIMATIONS).forEach(key => {
      preloadAnimation(key);
    });
  }, [preloadAnimation]);

  // 播放动画
  useEffect(() => {
    if (!currentAnimation || !isPlaying) return;

    const animImages = loadedImages[currentAnimationKey];
    if (!animImages || Object.keys(animImages).length === 0) return;

    if (intervalRef.current) {
      clearTimeout(intervalRef.current);
    }

    const currentDelay = currentAnimation.frames[currentFrame]?.delay || 125;

    intervalRef.current = setTimeout(() => {
      setCurrentFrame((prev) => {
        const nextFrame = prev + 1;
        if (nextFrame >= currentAnimation.frames.length) {
          if (!currentAnimation.loop) {
            setIsPlaying(false);
            return prev;
          }
          return 0;
        }
        return nextFrame;
      });
    }, currentDelay);

    return () => {
      if (intervalRef.current) {
        clearTimeout(intervalRef.current);
      }
    };
  }, [currentAnimation, currentFrame, loadedImages, currentAnimationKey, isPlaying]);

  // 渲染当前帧
  const renderCurrentFrame = () => {
    if (!currentAnimation) {
      return (
        <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-2xl">
          <p className="text-gray-500">请选择一个动画</p>
        </div>
      );
    }

    const animImages = loadedImages[currentAnimationKey];
    const imageUrl = animImages?.[currentFrame];

    if (!imageUrl) {
      return (
        <div className="w-full h-full bg-gray-100 flex items-center justify-center rounded-2xl">
          <p className="text-gray-400 text-sm">加载中...</p>
        </div>
      );
    }

    return (
      <img 
        src={imageUrl} 
        alt={`${currentAnimation.displayName} ${currentFrame}`}
        className="w-full h-full object-contain"
        style={{ imageRendering: 'crisp-edges' }}
      />
    );
  };

  // 获取当前分类的动画列表
  const getCurrentCategoryAnimations = () => {
    return Object.entries(ANIMATION_CATEGORIES[selectedCategory].animations);
  };

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col">
      {/* 顶部固定区域 */}
      <div className="flex-shrink-0 px-8 pt-6 pb-3">
        <div className="max-w-7xl mx-auto">
          {/* 标题和返回按钮 */}
          <div className="relative text-center mb-3">
            <h1 className="text-3xl font-bold text-gray-800 mb-1">🎭 吉祥物动画测试</h1>
            <p className="text-sm text-gray-600">点击按钮测试不同的动画效果</p>
            
            {/* 返回按钮 - 右上角绝对定位 */}
            <button
              onClick={() => navigate(-1)}
              className="absolute top-0 right-0 flex items-center gap-2 px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 rounded-xl shadow-md transition-all hover:shadow-lg"
            >
              <svg 
                className="w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M6 18L18 6M6 6l12 12" 
                />
              </svg>
              <span className="font-medium">返回</span>
            </button>
          </div>
        </div>
      </div>

      {/* 可滚动内容区域 */}
      <div className="flex-1 overflow-y-auto px-8 pb-6">
        <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧：吉祥物预览 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl p-6 lg:sticky lg:top-0">
              <h2 className="text-xl font-bold text-gray-800 mb-4">预览区</h2>
              
              {/* 吉祥物显示 */}
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-4 mb-4">
                {renderCurrentFrame()}
              </div>

              {/* 动画信息 */}
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <p className="text-sm text-gray-600 mb-1">当前动画</p>
                <p className="font-bold text-lg text-gray-800">
                  {currentAnimation?.displayName || '未选择'}
                </p>
                <p className="text-xs text-gray-500 font-mono mb-2">
                  {currentAnimationKey || ''}
                </p>
                <p className="text-xs text-gray-500 mb-2">{animationInfo}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">帧数: {currentFrame + 1} / {currentAnimation?.frames.length || 0}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${currentAnimation?.loop ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                    {currentAnimation?.loop ? '循环' : '单次'}
                  </span>
                </div>
              </div>

              {/* 控制按钮 */}
              <div className="flex gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`flex-1 py-2 px-4 rounded-xl font-medium transition-colors ${
                    isPlaying 
                      ? 'bg-yellow-500 hover:bg-yellow-600 text-white' 
                      : 'bg-green-500 hover:bg-green-600 text-white'
                  }`}
                >
                  {isPlaying ? '⏸️ 暂停' : '▶️ 播放'}
                </button>
                <button
                  onClick={() => {
                    setCurrentFrame(0);
                    setIsPlaying(true);
                  }}
                  className="flex-1 py-2 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium transition-colors"
                >
                  🔄 重播
                </button>
              </div>
            </div>
          </div>

          {/* 右侧：动画分类和按钮 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-xl p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">动画列表</h2>

              {/* 分类标签 */}
              <div className="flex flex-wrap gap-2 mb-6">
                {Object.entries(ANIMATION_CATEGORIES).map(([key, category]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedCategory(key as keyof typeof ANIMATION_CATEGORIES)}
                    className={`px-4 py-2 rounded-xl font-medium transition-all ${
                      selectedCategory === key
                        ? `${category.color} text-white shadow-lg scale-105`
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {category.name}
                    <span className="ml-2 text-xs opacity-75">
                      ({Object.keys(category.animations).length})
                    </span>
                  </button>
                ))}
              </div>

              {/* 动画按钮网格 - 添加内外边距和边框 */}
              <div className="border-2 border-gray-200 rounded-xl p-3">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-[320px] overflow-y-auto pr-2">
                  {getCurrentCategoryAnimations().map(([key, animation]) => {
                    const isActive = currentAnimationKey === key;
                    const loadedCount = loadedImages[key] ? Object.keys(loadedImages[key]).length : 0;
                    const totalFrames = animation.frames.length;
                    const isLoaded = loadedCount === totalFrames;
                    
                    return (
                      <button
                        key={key}
                        onClick={() => changeAnimation(key)}
                        className={`relative p-4 rounded-xl border-2 transition-all ${
                          isActive
                            ? 'border-blue-500 bg-blue-50 shadow-lg scale-105'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <div className="text-left">
                          <p className="font-medium text-gray-800 mb-1 text-sm">
                            {animation.displayName}
                          </p>
                          <p className="text-xs text-gray-400 font-mono mb-2 truncate">
                            {key}
                          </p>
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>{totalFrames} 帧</span>
                            <span className={`px-2 py-0.5 rounded-full ${
                              isLoaded 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {isLoaded ? '✓' : '...'}
                            </span>
                          </div>
                        </div>
                        {isActive && (
                          <div className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 统计信息 */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-blue-50 rounded-xl p-3">
                    <p className="text-2xl font-bold text-blue-600">
                      {Object.keys(ALL_ANIMATIONS).length}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">总动画数</p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-3">
                    <p className="text-2xl font-bold text-green-600">
                      {Object.keys(loadedImages).length}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">已加载</p>
                  </div>
                  <div className="bg-purple-50 rounded-xl p-3">
                    <p className="text-2xl font-bold text-purple-600">
                      {Object.keys(ANIMATION_CATEGORIES[selectedCategory].animations).length}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">当前分类</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

