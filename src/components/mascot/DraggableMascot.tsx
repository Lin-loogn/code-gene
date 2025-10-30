/**
 * 可拖动吉祥物组件
 * 单一职责：在游戏开发页面提供可拖动的吉祥物，位于最顶层
 */
import React, { useState, useRef, useEffect } from 'react';

interface DraggableMascotProps {
  onDragStart?: () => void;
  onDragEnd?: () => void;
}

export const DraggableMascot: React.FC<DraggableMascotProps> = ({ 
  onDragStart, 
  onDragEnd 
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const mascotRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<NodeJS.Timeout | null>(null);

  // 动画帧数组
  const animationFrames = [
    '/src/assets/images/vup/Default/Happy/1/循环A_000_125.png',
    '/src/assets/images/vup/Default/Happy/1/循环A_001_125.png',
    '/src/assets/images/vup/Default/Happy/1/循环A_002_125.png',
    '/src/assets/images/vup/Default/Happy/1/循环A_003_125.png',
    '/src/assets/images/vup/Default/Happy/1/循环A_004_125.png',
    '/src/assets/images/vup/Default/Happy/1/循环A_005_250.png',
    '/src/assets/images/vup/Default/Happy/1/循环A_006_125.png',
    '/src/assets/images/vup/Default/Happy/1/循环A_007_125.png',
    '/src/assets/images/vup/Default/Happy/1/循环A_008_125.png',
    '/src/assets/images/vup/Default/Happy/1/循环A_009_125.png',
    '/src/assets/images/vup/Default/Happy/1/循环A_010_125.png',
    '/src/assets/images/vup/Default/Happy/1/循环A_011_125.png',
    '/src/assets/images/vup/Default/Happy/1/循环A_012_250.png'
  ];

  // 动画播放
  useEffect(() => {
    const animate = () => {
      setCurrentFrame((prevFrame) => (prevFrame + 1) % animationFrames.length);
      animationRef.current = setTimeout(animate, 125); // 125ms间隔
    };

    animationRef.current = setTimeout(animate, 125);

    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, [animationFrames.length]);

  // 初始化位置到游戏展示部分的中间
  useEffect(() => {
    // 计算游戏面板的中心位置
    // 游戏面板在右侧，从 (32 + 440 + 32)px 开始到 window.innerWidth - 32px
    const gamePanelLeft = 32 + 440 + 32; // p-8 + w-[440px] + gap-8
    const gamePanelRight = window.innerWidth - 32; // window width - p-8
    const gamePanelCenterX = gamePanelLeft + (gamePanelRight - gamePanelLeft) / 2;
    
    // 页面垂直中心
    const centerY = window.innerHeight / 2 - 150; // 300px高度的一半
    
    setPosition({ 
      x: gamePanelCenterX - 150, // 300px宽度的一半
      y: centerY 
    });
  }, []);

  // 监听避让事件
  useEffect(() => {
    const handleAvoidance = (event: CustomEvent) => {
      const { targetPanel } = event.detail;
      
      // 如果正在拖动或动画中，不执行避让
      if (isDragging || isAnimating) return;
      
      // 计算面板区域
      const chatPanelLeft = 32; // p-8 = 32px
      const chatPanelRight = 32 + 440; // p-8 + w-[440px]
      const gamePanelLeft = 32 + 440 + 32; // p-8 + w-[440px] + gap-8
      const gamePanelRight = window.innerWidth - 32; // window width - p-8
      
      // 检查吉祥物当前位置是否在目标面板区域内
      const mascotCenterX = position.x + 150; // 吉祥物中心X坐标
      let shouldAvoid = false;
      let targetX = position.x;
      
      if (targetPanel === 'chat') {
        // 点击聊天面板，检查是否在聊天区域
        if (mascotCenterX >= chatPanelLeft && mascotCenterX <= chatPanelRight) {
          shouldAvoid = true;
          // 移动到游戏面板中心
          targetX = gamePanelLeft + (gamePanelRight - gamePanelLeft) / 2 - 150;
        }
      } else if (targetPanel === 'game') {
        // 点击游戏面板，检查是否在游戏区域
        if (mascotCenterX >= gamePanelLeft && mascotCenterX <= gamePanelRight) {
          shouldAvoid = true;
          // 移动到聊天面板中心
          targetX = chatPanelLeft + (chatPanelRight - chatPanelLeft) / 2 - 150;
        }
      }
      
      if (shouldAvoid) {
        setIsAnimating(true);
        
        // 平滑移动到目标位置
        const startX = position.x;
        const distance = targetX - startX;
        const duration = 500; // 0.5秒
        const startTime = Date.now();
        
        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // 使用easeInOutCubic缓动函数
          const easeProgress = progress < 0.5 
            ? 4 * progress * progress * progress 
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;
          
          const currentX = startX + distance * easeProgress;
          setPosition({ x: currentX, y: position.y });
          
          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            setIsAnimating(false);
          }
        };
        
        requestAnimationFrame(animate);
      }
    };
    
    window.addEventListener('mascot-avoidance', handleAvoidance as EventListener);
    
    return () => {
      window.removeEventListener('mascot-avoidance', handleAvoidance as EventListener);
    };
  }, [position.x, position.y, isDragging, isAnimating]);

  // 处理鼠标按下事件
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return; // 只响应左键
    if (isAnimating) return; // 动画中不允许拖动
    
    setIsDragging(true);
    onDragStart?.(); // 调用拖动开始回调
    
    const rect = mascotRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };

  // 处理鼠标移动事件
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      
      setPosition({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      onDragEnd?.(); // 调用拖动结束回调
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  return (
    <div
      ref={mascotRef}
      className={`fixed z-[9999] select-none ${
        isAnimating ? 'cursor-default' : 'cursor-move'
      }`}
      style={{
        left: position.x,
        top: position.y,
        transition: isAnimating ? 'none' : 'transform 0.2s ease-out'
      }}
      onMouseDown={handleMouseDown}
    >
      {/* 吉祥物图片 - 300x300，无阴影，带动画 */}
      <div className="w-[300px] h-[300px] rounded-3xl overflow-hidden">
        <img 
          src={animationFrames[currentFrame]} 
          alt="可拖动吉祥物" 
          className="w-full h-full object-contain"
          draggable={false}
          onError={(e) => {
            console.warn('吉祥物图片加载失败，使用默认图片');
            e.currentTarget.src = '/src/assets/images/vpet.png';
          }}
        />
      </div>
      
      {/* 拖动提示 */}
      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/70 text-white text-xs px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        拖动我
      </div>
    </div>
  );
};
