/**
 * 游戏库装饰背景组件
 * 单一职责：为游戏库页面左右留白区域添加童趣的装饰元素和动画
 */
import React from 'react';

/**
 * 左侧装饰背景
 */
export const GameLibraryBackgroundLeft: React.FC = () => {
  return (
    <>
      {/* 飘浮的云朵 - 顶部和底部 */}
      <div className="absolute top-16 left-12 text-5xl animate-float-slow" style={{ opacity: 0.15 }}>
        ☁️
      </div>
      <div className="absolute bottom-16 left-16 text-5xl animate-float-slower" style={{ opacity: 0.12 }}>
        ☁️
      </div>
      
      {/* 闪烁的星星 - 中上和中下 */}
      <div className="absolute top-[30%] left-[20%] text-3xl animate-twinkle" style={{ opacity: 0.2 }}>
        ⭐
      </div>
      <div className="absolute bottom-[30%] left-[25%] text-2xl animate-twinkle-slow" style={{ opacity: 0.15 }}>
        ✨
      </div>
      
      {/* 跳动的装饰 - 中部 */}
      <div className="absolute top-[50%] left-[10%] text-4xl animate-bounce-slow" style={{ opacity: 0.15 }}>
        🌈
      </div>
    </>
  );
};

/**
 * 右侧装饰背景
 */
export const GameLibraryBackgroundRight: React.FC = () => {
  return (
    <>
      {/* 飘浮的云朵 - 顶部和底部 */}
      <div className="absolute top-20 right-16 text-5xl animate-float-slower" style={{ opacity: 0.15 }}>
        ☁️
      </div>
      <div className="absolute bottom-20 right-20 text-5xl animate-float-slow" style={{ opacity: 0.12 }}>
        ☁️
      </div>
      
      {/* 闪烁的星星 - 中上和中下 */}
      <div className="absolute top-[35%] right-[20%] text-3xl animate-twinkle-slow" style={{ opacity: 0.2 }}>
        ⭐
      </div>
      <div className="absolute bottom-[35%] right-[25%] text-2xl animate-twinkle" style={{ opacity: 0.15 }}>
        🌟
      </div>
      
      {/* 跳动的装饰 - 中部 */}
      <div className="absolute top-[52%] right-[12%] text-4xl animate-bounce-slow" style={{ opacity: 0.15 }}>
        🎮
      </div>
    </>
  );
};

