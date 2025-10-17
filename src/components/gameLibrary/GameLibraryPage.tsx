/**
 * 游戏库页面组件
 * 单一职责：整合游戏库页面的所有组件，处理页面级逻辑
 */
import React, { useState, useMemo, useCallback, useRef } from 'react';
import { Header } from '@/components/layout/Header';
import { FixedMascotPanel } from '@/components/mascot';
import { GameTabButtons, GameLibrary } from '@/components/gameLibrary';
import { GameType, GameLibraryItem } from '@/types';

export const GameLibraryPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GameType>('my');
  const [mascotMessage, setMascotMessage] = useState('');
  
  // 为每个标签页维护独立的滚动位置
  const [scrollPositions, setScrollPositions] = useState<Record<GameType, number>>({
    my: 0,
    system: 0
  });

  // 预制的游戏数据
  const allGames: GameLibraryItem[] = [
    // 我的游戏 - 11个
    {
      id: '1',
      name: '超级跳跃冒险',
      thumbnail: 'gradient-pink',
      description: '一个有趣的跳跃游戏',
      type: 'my',
      createdAt: Date.now() - 86400000,
      updatedAt: Date.now() - 3600000,
    },
    {
      id: '2',
      name: '太空射击',
      thumbnail: 'gradient-blue',
      description: '在太空中射击敌人',
      type: 'my',
      createdAt: Date.now() - 172800000,
      updatedAt: Date.now() - 7200000,
    },
    {
      id: '3',
      name: '迷宫探险',
      thumbnail: 'gradient-green',
      description: '找到迷宫的出口',
      type: 'my',
      createdAt: Date.now() - 259200000,
      updatedAt: Date.now() - 10800000,
    },
    {
      id: '4',
      name: '数字拼图',
      thumbnail: 'gradient-yellow',
      description: '挑战你的逻辑思维',
      type: 'my',
      createdAt: Date.now() - 345600000,
      updatedAt: Date.now() - 14400000,
    },
    {
      id: '5',
      name: '颜色匹配',
      thumbnail: 'gradient-red',
      description: '匹配相同颜色的方块',
      type: 'my',
      createdAt: Date.now() - 432000000,
      updatedAt: Date.now() - 18000000,
    },
    {
      id: '6',
      name: '水果忍者',
      thumbnail: 'gradient-purple',
      description: '切水果的爽快游戏',
      type: 'my',
      createdAt: Date.now() - 518400000,
      updatedAt: Date.now() - 21600000,
    },
    {
      id: '7',
      name: '弹珠台',
      thumbnail: 'gradient-indigo',
      description: '经典的弹珠游戏',
      type: 'my',
      createdAt: Date.now() - 604800000,
      updatedAt: Date.now() - 25200000,
    },
    {
      id: '8',
      name: '飞行小鸟',
      thumbnail: 'gradient-teal',
      description: '控制小鸟避开障碍',
      type: 'my',
      createdAt: Date.now() - 691200000,
      updatedAt: Date.now() - 28800000,
    },
    {
      id: '9',
      name: '连连看',
      thumbnail: 'gradient-amber',
      description: '连接相同的图案',
      type: 'my',
      createdAt: Date.now() - 777600000,
      updatedAt: Date.now() - 32400000,
    },
    {
      id: '10',
      name: '记忆翻牌',
      thumbnail: 'gradient-orange',
      description: '翻牌配对记忆游戏',
      type: 'my',
      createdAt: Date.now() - 864000000,
      updatedAt: Date.now() - 36000000,
    },
    {
      id: '11',
      name: '数字华容道',
      thumbnail: 'gradient-rose',
      description: '滑动数字拼图游戏',
      type: 'my',
      createdAt: Date.now() - 950400000,
      updatedAt: Date.now() - 39600000,
    },
    // 系统游戏 - 10个
    {
      id: '12',
      name: '经典贪吃蛇',
      thumbnail: 'gradient-purple',
      description: '经典的游戏模板',
      type: 'system',
      createdAt: Date.now() - 1036800000,
      updatedAt: Date.now() - 43200000,
    },
    {
      id: '13',
      name: '俄罗斯方块',
      thumbnail: 'gradient-indigo',
      description: '经典的方块游戏',
      type: 'system',
      createdAt: Date.now() - 1123200000,
      updatedAt: Date.now() - 46800000,
    },
    {
      id: '14',
      name: '打砖块',
      thumbnail: 'gradient-teal',
      description: '用球拍击打砖块',
      type: 'system',
      createdAt: Date.now() - 1209600000,
      updatedAt: Date.now() - 50400000,
    },
    {
      id: '15',
      name: '平台跳跃',
      thumbnail: 'gradient-amber',
      description: '跳跃平台收集金币',
      type: 'system',
      createdAt: Date.now() - 1296000000,
      updatedAt: Date.now() - 54000000,
    },
    {
      id: '16',
      name: '赛车游戏',
      thumbnail: 'gradient-orange',
      description: '驾驶赛车避开障碍',
      type: 'system',
      createdAt: Date.now() - 1382400000,
      updatedAt: Date.now() - 57600000,
    },
    {
      id: '17',
      name: '消除游戏',
      thumbnail: 'gradient-rose',
      description: '消除三个相同的方块',
      type: 'system',
      createdAt: Date.now() - 1468800000,
      updatedAt: Date.now() - 61200000,
    },
    {
      id: '18',
      name: '飞机大战',
      thumbnail: 'gradient-slate',
      description: '驾驶飞机消灭敌机',
      type: 'system',
      createdAt: Date.now() - 1555200000,
      updatedAt: Date.now() - 64800000,
    },
    {
      id: '19',
      name: '塔防游戏',
      thumbnail: 'gradient-emerald',
      description: '建造防御塔阻止敌人',
      type: 'system',
      createdAt: Date.now() - 1641600000,
      updatedAt: Date.now() - 68400000,
    },
    {
      id: '20',
      name: '益智拼图',
      thumbnail: 'gradient-violet',
      description: '移动方块完成拼图',
      type: 'system',
      createdAt: Date.now() - 1728000000,
      updatedAt: Date.now() - 72000000,
    },
    {
      id: '21',
      name: '音乐节拍',
      thumbnail: 'gradient-fuchsia',
      description: '跟着音乐节拍点击',
      type: 'system',
      createdAt: Date.now() - 1814400000,
      updatedAt: Date.now() - 75600000,
    },
  ];

  // 根据当前标签过滤游戏
  const filteredGames = useMemo(() => {
    return allGames.filter(game => game.type === activeTab);
  }, [activeTab]);

  // 处理滚动位置变化 - 使用 useCallback 和防抖优化
  const scrollTimeoutRef = useRef<number | null>(null);
  
  const handleScrollChange = useCallback((scrollTop: number) => {
    // 清除之前的定时器
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    // 防抖处理，减少状态更新频率
    scrollTimeoutRef.current = setTimeout(() => {
      setScrollPositions(prev => ({
        ...prev,
        [activeTab]: scrollTop
      }));
    }, 16); // 约60fps的频率
  }, [activeTab]);

  // 处理标签切换
  const handleTabChange = (tab: GameType) => {
    setActiveTab(tab);
    const message = tab === 'my' 
      ? '这些是你自己创建的游戏哦！可以随时编辑和分享～' 
      : '系统游戏有很多有趣的模板，你可以参考学习呢！';
    setMascotMessage(message);
  };

  // 处理游戏操作
  const handlePlay = (game: GameLibraryItem) => {
    setMascotMessage(`准备开始玩"${game.name}"啦！🎮 加油哦～`);
    // TODO: 实现游戏启动逻辑
  };

  const handleEdit = (game: GameLibraryItem) => {
    setMascotMessage(`开始编辑"${game.name}"！让我来帮你一起改进这个游戏吧～`);
    // TODO: 实现游戏编辑逻辑
    window.location.href = '/development';
  };

  const handleShare = (game: GameLibraryItem) => {
    setMascotMessage(`"${game.name}"分享成功！朋友们一定会喜欢的～`);
    // TODO: 实现游戏分享逻辑
  };

  const handleDelete = (game: GameLibraryItem) => {
    setMascotMessage(`确定要删除"${game.name}"吗？这个操作不能撤销哦！⚠️`);
    // TODO: 实现游戏删除逻辑
  };

  // 清理定时器
  React.useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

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
        
        {/* 右侧游戏库区域 - 占2/3宽度 */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* 切换按钮 */}
          <div className="flex-shrink-0 mb-6 flex justify-center">
            <div className="w-1/2">
              <GameTabButtons 
                activeTab={activeTab}
                onTabChange={handleTabChange}
              />
            </div>
          </div>
          
          {/* 游戏库展示 */}
          <div className="flex-1 overflow-hidden">
            <GameLibrary
              games={filteredGames}
              onPlay={handlePlay}
              onEdit={handleEdit}
              onShare={handleShare}
              onDelete={handleDelete}
              scrollTop={scrollPositions[activeTab]}
              onScrollChange={handleScrollChange}
              gameType={activeTab}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
