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
 * @param onEvent - SSE 事件回调
 * @returns Promise<void>
 */
export const streamChat = async (
  sessionId: number,
  params: ChatRequestParams,
  onEvent: (event: string, data: any) => void
): Promise<void> => {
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
  
  // 使用 fetch 实现 SSE 流式请求
  try {
    const response = await fetch(url, {
      method: 'POST',
      body: formData,
      headers: {
        // 注意：不要设置 Content-Type，让浏览器自动设置（FormData会自动设置boundary）
        'Accept': 'text/event-stream',
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    if (!response.body) {
      throw new Error('Response body is null');
    }
    
    // 读取流式响应
    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    
    while (true) {
      const { done, value } = await reader.read();
      
      if (done) {
        break;
      }
      
      // 将新数据添加到缓冲区
      buffer += decoder.decode(value, { stream: true });
      
      // 按行分割数据
      const lines = buffer.split('\n');
      
      // 保留最后一个不完整的行
      buffer = lines.pop() || '';
      
      // 解析 SSE 消息
      let currentEvent = '';
      let currentData = '';
      
      for (const line of lines) {
        // 跳过空行
        if (line.trim() === '') {
          // 空行表示一条消息结束
          if (currentEvent && currentData) {
            try {
              const parsedData = JSON.parse(currentData);
              onEvent(currentEvent, parsedData);
            } catch (error) {
              console.error('Failed to parse SSE data:', error, currentData);
            }
            currentEvent = '';
            currentData = '';
          }
          continue;
        }
        
        // 解析 event: 行
        if (line.startsWith('event:')) {
          currentEvent = line.substring(6).trim();
        }
        
        // 解析 data: 行
        if (line.startsWith('data:')) {
          const dataLine = line.substring(5).trim();
          currentData += dataLine;
        }
      }
    }
    
    // 处理缓冲区中剩余的数据
    if (buffer.trim()) {
      console.warn('Remaining buffer data:', buffer);
    }
    
  } catch (error) {
    console.error('StreamChat error:', error);
    
    // 触发错误事件
    onEvent('error', {
      error: error instanceof Error ? error.message : '未知错误',
      code: 9999,
    });
    
    throw error;
  }
};

// ==================== 素材管理接口 ====================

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
