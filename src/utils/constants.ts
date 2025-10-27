/**
 * 常量定义
 * 集中管理应用中使用的常量
 */

/** API 端点配置 */
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  TIMEOUT: 30000, // 30秒
  ENDPOINTS: {
    CREATE_GAME: '/api/game/create',
    GET_ASSETS: '/api/assets',
    UPLOAD_ASSET: '/api/assets/upload',
  },
};

/** 游戏服务器配置 */
export const GAME_SERVER_CONFIG = {
  BASE_URL: import.meta.env.VITE_GAME_SERVER_URL || 'http://localhost:2333',
  TIMEOUT: 10000, // 10秒
};

/** 9:16模式游戏服务器配置 */
export const GAME_SERVER_CONFIG_9x16 = {
  BASE_URL: import.meta.env.VITE_GAME_SERVER_URL_9x16 || 'http://localhost:3000',
  TIMEOUT: 10000, // 10秒
};

/** Tab 配置 */
export const TABS = [
  { key: 'game' as const, label: '游戏展示', icon: 'Gamepad2' },
  { key: 'assets' as const, label: '游戏素材', icon: 'Package' },
  { key: 'code' as const, label: '查看代码', icon: 'Code', disabled: true },
];

/** 默认欢迎消息 */
export const WELCOME_MESSAGES = [
  {
    role: 'assistant' as const,
    content: '嗨！我是你的 AI 创意小助手 🤖✨\n\n我可以帮你把脑海里的游戏想法变成真实的游戏哦！',
  },
  {
    role: 'assistant' as const,
    content: '告诉我你想做什么游戏吧～ 比如：\n\n🐱 小猫抓鱼大冒险\n🚀 太空探险射击游戏\n🏃 跳跃闯关冲冲冲\n🧩 益智解谜大挑战\n\n或者随便说说你的创意，我都能理解！',
  },
];

/** 聊天输入框占位符 */
export const CHAT_PLACEHOLDERS = [
  '告诉我你想做什么游戏...',
  '比如：我想做一个跑酷游戏',
  '你的游戏创意是什么？',
  '描述一下你想要的游戏...',
];

/** 游戏沙箱HTML模板 */
export const GAME_SANDBOX_TEMPLATE = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Game Sandbox</title>
  <script src="https://cdn.jsdelivr.net/npm/phaser@3.70.0/dist/phaser.min.js"></script>
  <style>
    * { margin: 0; padding: 0; }
    body { 
      overflow: hidden; 
      background: #1a1a2e;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
    }
    #game-container {
      box-shadow: 0 0 20px rgba(0,0,0,0.5);
    }
  </style>
</head>
<body>
  <div id="game-container"></div>
  <script>
    // 游戏代码将被注入到这里
    {{GAME_CODE}}
  </script>
</body>
</html>
`;

/** 错误提示信息 */
export const ERROR_MESSAGES = {
  NETWORK_ERROR: '网络连接失败，请检查网络后重试',
  GAME_LOAD_ERROR: '游戏加载失败，请重试',
  INVALID_INPUT: '请输入有效的游戏描述',
  SERVER_ERROR: '服务器出错了，请稍后重试',
  TIMEOUT: '请求超时，请重试',
};

/** UI 动画时长 */
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
};

/** 本地存储键名 */
export const STORAGE_KEYS = {
  CONVERSATION_ID: 'kids_coding_conversation_id',
  GAME_HISTORY: 'kids_coding_game_history',
  USER_PREFERENCES: 'kids_coding_user_preferences',
};

