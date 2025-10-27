/**
 * 游戏 API 服务
 * 单一职责：封装所有游戏相关的后端接口交互逻辑
 */
import axios, { AxiosInstance } from 'axios';
import type {
  ApiResponse,
  ChatRequestParams,
  GetAssetsResponse,
} from '@/types/api';

// ==================== API 配置 ====================

/** API 基础配置 */
const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  timeout: 30000, // 30秒超时
};

/** 创建 axios 实例 */
const apiClient: AxiosInstance = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ==================== 请求/响应拦截器 ====================

/** 请求拦截器 */
apiClient.interceptors.request.use(
  (config) => {
    // TODO: 可以在这里添加 token 等认证信息
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    console.error('请求错误:', error);
    return Promise.reject(error);
  }
);

/** 响应拦截器 */
apiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    console.error('响应错误:', error);
    
    // 统一错误处理
    if (error.response) {
      // 服务器返回了错误状态码
      const { status, data } = error.response;
      switch (status) {
        case 400:
          console.error('请求参数错误');
          break;
        case 401:
          console.error('未授权，请重新登录');
          // TODO: 跳转到登录页
          break;
        case 403:
          console.error('拒绝访问');
          break;
        case 404:
          console.error('请求的资源不存在');
          break;
        case 500:
          console.error('服务器内部错误');
          break;
        default:
          console.error(`错误: ${status}`);
      }
      return Promise.reject(data || error.message);
    } else if (error.request) {
      // 请求已发出，但没有收到响应
      console.error('网络错误，请检查网络连接');
      return Promise.reject('网络错误，请检查网络连接');
    } else {
      // 请求配置出错
      console.error('请求配置错误:', error.message);
      return Promise.reject(error.message);
    }
  }
);

// ==================== AI 对话接口 ====================

/**
 * 流式对话生成游戏
 * @param sessionId - 会话ID（前端使用雪花算法生成）
 * @param params - 聊天请求参数
 * @param _onEvent - SSE 事件回调（待实现）
 * @returns Promise<void>
 */
export const streamChat = async (
  sessionId: number,
  params: ChatRequestParams,
  _onEvent: (event: string, data: any) => void
): Promise<void> => {
  // TODO: 实现 SSE 流式请求逻辑
  const url = `${API_CONFIG.baseURL}/api/chat/${sessionId}`;
  
  // 构建 FormData（支持文件上传）
  const formData = new FormData();
  formData.append('message', params.message);
  
  if (params.orientation) {
    formData.append('orientation', params.orientation);
  }
  
  if (params.gameContext) {
    formData.append('gameContext', JSON.stringify(params.gameContext));
  }
  
  if (params.userId) {
    formData.append('userId', params.userId.toString());
  }
  
  if (params.images && params.images.length > 0) {
    params.images.forEach((image) => {
      formData.append('images', image);
    });
  }
  
  // TODO: 使用 EventSource 或 fetch 实现 SSE 流式请求
  console.log('streamChat 接口待实现:', { url, formData });
};

// ==================== 素材管理接口 ====================
 * Mock: 创建游戏
 * 实际开发中，后端准备好后可以切换到真实API
 */
export const mockCreateGame = async (
  request: CreateGameRequest
): Promise<ApiResponse<CreateGameResponse>> => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // 生成简单的Phaser游戏代码
  generateMockGameCode(request.userMessage, request.gameConfig);
  
  return {
    success: true,
    data: {
      game: {
        id: `game_${Date.now()}`,
        title: '我的小游戏',
        description: request.userMessage,
        url: `https://mock-game-server.com/game/${Date.now()}`,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      conversationId: request.conversationId || `conv_${Date.now()}`,
      assistantMessage: `太棒了！我已经帮你创建了一个游戏！🎮\n\n这个游戏包含了你想要的功能，快去右边看看效果吧！`,
    },
  };
};

/**
 * 生成Mock游戏代码
 */
const generateMockGameCode = (_userMessage: string, _gameConfig: CreateGameRequest['gameConfig']): string => {
  return `
const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  backgroundColor: '#87CEEB',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 300 },
      debug: false
    }
  },
  scene: {
    preload: preload,
    create: create,
    update: update
  }
};

const game = new Phaser.Game(config);

function preload() {
  // 这里可以加载素材
}

function create() {
  // 添加文字提示
  this.add.text(400, 300, '你的游戏：\\n${_userMessage}', {
    fontSize: '32px',
    fill: '#fff',
    align: 'center'
  }).setOrigin(0.5);
  
  // 添加简单的交互
  this.add.text(400, 400, '点击屏幕开始！', {
    fontSize: '24px',
    fill: '#ffff00'
  }).setOrigin(0.5);
  
  // 创建一些星星
  for (let i = 0; i < 50; i++) {
    const x = Phaser.Math.Between(0, 800);
    const y = Phaser.Math.Between(0, 600);
    const star = this.add.circle(x, y, 2, 0xffffff);
    
    this.tweens.add({
      targets: star,
      alpha: 0.3,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      delay: Math.random() * 1000
    });
  }
}

function update() {
  // 游戏更新逻辑
}
  `;
};

/**
 * 获取游戏素材列表
 * @param gameId - 游戏ID
 * @param version - 版本号（可选，不传则返回最新版本）
 * @returns Promise<GetAssetsResponse>
 */
export const getGameAssets = async (
  gameId: number,
  version?: number
): Promise<ApiResponse<GetAssetsResponse>> => {
  const params = version ? { version } : {};
  return apiClient.get(`/api/assets/${gameId}`, { params });
};


// ==================== 导出 ====================

export const gameApi = {
  // AI 对话
  streamChat,
  
  // 素材管理
  getGameAssets,
  
  // 游戏管理（暂时注释，等接口确认后再启用）
  // getGameVersions,
  // getGameRun,
};

export default gameApi;
