/**
 * 游戏对话文案配置
 * 根据游戏状态提供智能对话
 */
import { GamePlayState } from '@/types';

// 对话文案映射
export const GAME_DIALOGUES: Record<GamePlayState, string[]> = {
  loading: [
    '游戏正在加载中...稍等一下下哦！⏳',
    '马上就好啦，准备好了吗？🎮',
    '加载中...我们马上就能玩了！✨',
  ],
  
  ready: [
    '加油哦！相信你能赢！🎮',
    '准备好了吗？开始吧！✨',
    '我会在这里为你加油的！💪',
    '放轻松，享受游戏的乐趣～🌟',
  ],
  
  playing: [
    '哇，打得真棒！🌟',
    '继续保持！你很有天赋呢～',
    '好厉害！再接再厉！💫',
    '你真是游戏高手！加油！',
    '太精彩了！我都看入迷了～',
  ],
  
  paused: [
    '休息一下吧～☕',
    '我就在这里等你哦～',
    '暂停中...随时准备继续！',
    '喝口水，待会再战！💧',
  ],
  
  gameOver: [
    '别灰心，再来一次！💙',
    '没关系的，失败是成功之母～',
    '休息一下，待会再战！',
    '不要放弃哦，你一定可以的！💪',
    '加油！下次一定能赢！',
  ],
  
  victory: [
    '太棒了！你真是游戏高手！🎉',
    '哇！你赢了！我就知道你可以的！',
    '厉害厉害！下次挑战更难的吧！',
    '完美！你太厉害了！🏆',
    '恭喜过关！你真是天才！✨',
  ],
};

// 获取随机对话
export const getRandomDialogue = (state: GamePlayState): string => {
  const dialogues = GAME_DIALOGUES[state];
  return dialogues[Math.floor(Math.random() * dialogues.length)];
};

// 根据分数获取鼓励语
export const getScoreEncouragement = (score: number): string => {
  if (score === 0) return '加油！第一分马上就来了！';
  if (score < 10) return '不错哦！继续努力～';
  if (score < 50) return '哇！分数越来越高了！🌟';
  if (score < 100) return '太棒了！你真厉害！💫';
  return '无敌了！你是超级高手！🏆';
};

// 根据生命值获取提示
export const getLivesWarning = (lives: number): string => {
  if (lives <= 1) return '小心！只剩最后一条命了！⚠️';
  if (lives === 2) return '注意安全，还有2条命哦～';
  return '';
};

