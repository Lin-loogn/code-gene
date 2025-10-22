/**
 * API 服务层
 * 单一职责：处理所有后端API调用
 */
import axios, { AxiosInstance, AxiosError } from 'axios';
import { API_CONFIG, ERROR_MESSAGES } from '@/utils/constants';
import { 
  ApiResponse, 
  CreateGameRequest, 
  CreateGameResponse,
  GameAsset 
} from '@/types';

/** 创建 axios 实例 */
const createAxiosInstance = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // 请求拦截器
  instance.interceptors.request.use(
    (config) => {
      // 未来可以在这里添加token等
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // 响应拦截器
  instance.interceptors.response.use(
    (response) => response.data,
    (error: AxiosError) => {
      const errorMessage = handleApiError(error);
      return Promise.reject(new Error(errorMessage));
    }
  );

  return instance;
};

/** 统一错误处理 */
const handleApiError = (error: AxiosError): string => {
  if (error.code === 'ECONNABORTED') {
    return ERROR_MESSAGES.TIMEOUT;
  }
  
  if (!error.response) {
    return ERROR_MESSAGES.NETWORK_ERROR;
  }
  
  const status = error.response.status;
  
  if (status >= 500) {
    return ERROR_MESSAGES.SERVER_ERROR;
  }
  
  // 尝试从响应中获取错误信息
  const data = error.response.data as any;
  return data?.message || data?.error || ERROR_MESSAGES.SERVER_ERROR;
};

const apiClient = createAxiosInstance();

// ==================== API 方法 ====================

/**
 * 创建游戏
 * @param request 创建游戏请求参数
 * @returns 游戏配置和会话信息
 */
export const createGame = async (
  request: CreateGameRequest
): Promise<ApiResponse<CreateGameResponse>> => {
  try {
    const response = await apiClient.post<any, ApiResponse<CreateGameResponse>>(
      API_CONFIG.ENDPOINTS.CREATE_GAME,
      request
    );
    return response;
  } catch (error) {
    throw error;
  }
};

/**
 * 获取游戏素材列表
 * @returns 素材列表
 */
export const getGameAssets = async (): Promise<ApiResponse<GameAsset[]>> => {
  try {
    const response = await apiClient.get<any, ApiResponse<GameAsset[]>>(
      API_CONFIG.ENDPOINTS.GET_ASSETS
    );
    return response;
  } catch (error) {
    throw error;
  }
};

/**
 * 上传游戏素材
 * @param file 文件对象
 * @returns 上传后的素材信息
 */
export const uploadGameAsset = async (
  file: File
): Promise<ApiResponse<GameAsset>> => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await apiClient.post<any, ApiResponse<GameAsset>>(
      API_CONFIG.ENDPOINTS.UPLOAD_ASSET,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response;
  } catch (error) {
    throw error;
  }
};

// ==================== Mock API (开发阶段使用) ====================

/**
 * Mock: 创建游戏
 * 实际开发中，后端准备好后可以切换到真实API
 */
export const mockCreateGame = async (
  request: CreateGameRequest
): Promise<ApiResponse<CreateGameResponse>> => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // 生成简单的Phaser游戏代码
  const gameCode = generateMockGameCode(request.userMessage, request.gameConfig);
  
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
const generateMockGameCode = (userMessage: string, gameConfig: CreateGameRequest['gameConfig']): string => {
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
  this.add.text(400, 300, '你的游戏：\\n${userMessage}', {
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
 * Mock: 获取游戏素材
 */
export const mockGetGameAssets = async (): Promise<ApiResponse<GameAsset[]>> => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    success: true,
    data: [
      {
        id: 'asset_1',
        name: '小恐龙',
        type: 'sprite',
        url: 'https://labs.phaser.io/assets/sprites/phaser-dude.png',
        thumbnail: 'https://labs.phaser.io/assets/sprites/phaser-dude.png',
        metadata: { width: 32, height: 48 },
      },
      {
        id: 'asset_2',
        name: '星星',
        type: 'image',
        url: 'https://labs.phaser.io/assets/sprites/star.png',
        thumbnail: 'https://labs.phaser.io/assets/sprites/star.png',
        metadata: { width: 24, height: 22 },
      },
    ],
  };
};

// 导出：可以通过环境变量切换Mock/真实API
export const gameApi = {
  createGame: import.meta.env.VITE_USE_MOCK === 'true' ? mockCreateGame : createGame,
  getAssets: import.meta.env.VITE_USE_MOCK === 'true' ? mockGetGameAssets : getGameAssets,
  uploadAsset: uploadGameAsset,
};



