/**
 * 配置问题数据
 * 单一职责：提供配置流程中的问题和选项数据
 */
import { ConfigQuestion, ConfigStep } from '@/types/config';

// 游戏类型选项
const gameTypes = [
  { id: 'platform', name: '平台跳跃游戏', emoji: '🦘', description: '像超级马里奥一样跳跃冒险' },
  { id: 'puzzle', name: '益智解谜游戏', emoji: '🧩', description: '动脑筋解决有趣的谜题' },
  { id: 'action', name: '动作冒险游戏', emoji: '⚔️', description: '刺激的战斗和冒险' },
  { id: 'racing', name: '赛车竞速游戏', emoji: '🏎️', description: '驾驶赛车争夺第一名' },
  { id: 'puzzle-match', name: '消除匹配游戏', emoji: '💎', description: '消除相同颜色的方块' },
  { id: 'other', name: '其他类型', emoji: '🎮', description: '我有其他想法' }
];

// 游戏风格选项
const gameStyles = [
  { id: 'cute', name: '可爱卡通风格', emoji: '🌸', description: '粉嫩可爱，适合小朋友' },
  { id: 'anime', name: '动漫二次元风格', emoji: '✨', description: '日式动漫风格' },
  { id: 'pixel', name: '像素复古风格', emoji: '🕹️', description: '经典像素游戏风格' },
  { id: 'fantasy', name: '奇幻魔法风格', emoji: '🔮', description: '充满魔法的奇幻世界' },
  { id: 'sci-fi', name: '科幻未来风格', emoji: '🚀', description: '未来科技感十足' },
  { id: 'other', name: '其他风格', emoji: '🎨', description: '我有独特的想法' }
];

// 游戏方向选项
const gameOrientations = [
  { id: 'landscape', name: '横屏游戏', emoji: '🖥️', description: '16:9比例，适合电脑和横屏设备，视野更宽广' },
  { id: 'portrait', name: '竖屏游戏', emoji: '📱', description: '9:16比例，适合手机竖屏，操作更便捷' }
];

// 游戏操作选项
const gameControls = [
  { id: 'keyboard', name: '键盘操作', emoji: '⌨️', description: '使用键盘方向键和空格键' },
  { id: 'mouse', name: '鼠标点击', emoji: '🖱️', description: '点击鼠标进行游戏' },
  { id: 'touch', name: '触屏操作', emoji: '👆', description: '适合手机和平板' },
  { id: 'mixed', name: '混合操作', emoji: '🎯', description: '键盘+鼠标组合操作' },
  { id: 'other', name: '其他操作', emoji: '🎮', description: '我有特殊的操作想法' }
];

// 最近编辑的游戏（模拟数据）
const recentGames = [
  { id: '1', name: '超级跳跃冒险', emoji: '🦘', lastEdit: '2小时前' },
  { id: '2', name: '太空射击大战', emoji: '🚀', lastEdit: '1天前' },
  { id: '3', name: '魔法学院', emoji: '🔮', lastEdit: '3天前' },
  { id: '4', name: '机器人保卫战', emoji: '🤖', lastEdit: '1周前' },
  { id: '5', name: '彩虹消除', emoji: '🌈', lastEdit: '2周前' }
];

/**
 * 根据当前步骤获取问题数据
 */
export const getQuestionData = (currentStep: ConfigStep): ConfigQuestion => {
  switch (currentStep) {
    case 'initial':
      return {
        title: '你想要怎么开始呢？',
        options: [
          { id: 'new', name: '进行新的游戏开发', emoji: '✨', description: '从零开始创造全新的游戏' },
          { id: 'existing', name: '基于已有的游戏开发', emoji: '🔄', description: '继续编辑之前创建的游戏' }
        ]
      };
    case 'gameOrientation':
      return {
        title: '你的游戏是横屏还是竖屏？',
        options: gameOrientations
      };
    case 'gameType':
      return {
        title: '你的游戏类型是什么？',
        options: gameTypes
      };
    case 'gameStyle':
      return {
        title: '游戏风格是怎么样的？',
        options: gameStyles
      };
    case 'gameControl':
      return {
        title: '游戏的操作是怎么样的？',
        options: gameControls
      };
    case 'recentGames':
      return {
        title: '选择要编辑的游戏',
        options: recentGames
      };
    default:
      return { title: '', options: [] };
  }
};
