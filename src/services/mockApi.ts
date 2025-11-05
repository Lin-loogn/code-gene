/**
 * Mock API 服务
 * 单一职责：提供假数据用于前端测试（后端未就绪时使用）
 */
import { generateSnowflakeId } from '@shared/utils/snowflake';
import type {
  ChatRequestParams,
  SSEEventType,
  CompleteEventData,
  GetAssetsResponse,
  ApiResponse,
} from '@/types/api';

/**
 * 延迟函数
 */
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Mock 流式对话生成游戏
 */
export const mockStreamChat = async (
  sessionId: number,
  params: ChatRequestParams,
  onEvent: (event: SSEEventType, data: any) => void
): Promise<void> => {
  console.log('🎭 使用 Mock 数据模拟流式对话');
  console.log('Session ID:', sessionId);
  console.log('Params:', params);
  
  try {
    // 1. thinking 事件（演示增量更新：同一个id多次发送）
    await delay(3000);
    onEvent('thinking', {
      id: 'msg_001',
      content: `我理解了，你想创建一个${params.message}...`,
      progress: 5
    });
    
    await delay(3000);
    onEvent('thinking', {
      id: 'msg_001',
      content: `我理解了，你想创建一个${params.message}...让我来分析一下需求和设计方案。`,
      progress: 10
    });
    
    // 2. generating 事件 - 进度 20%
    await delay(3000);
    onEvent('generating', {
      id: 'msg_002',
      content: '正在设计游戏场景和角色...',
      progress: 20
    });
    
    // 3. generating 事件 - 进度 35%
    await delay(3000);
    onEvent('generating', {
      id: 'msg_003',
      content: '正在编写游戏逻辑代码...',
      progress: 35
    });
    
    // 4. generating 事件 - 进度 50%
    await delay(3000);
    onEvent('generating', {
      id: 'msg_004',
      content: '正在实现游戏交互...',
      progress: 50
    });
    
    // 5. message 事件
    await delay(3000);
    onEvent('message', {
      id: 'msg_005',
      content: `我已经创建了一个${params.gameContext?.gameConfig?.gameStyle || '可爱'}风格的游戏，使用${params.gameContext?.gameConfig?.gameControl || '键盘'}进行操作！`,
      progress: 60
    });
    
    // 6. generating 事件 - 进度 70%
    await delay(3000);
    onEvent('generating', {
      id: 'msg_006',
      content: '正在生成游戏素材...',
      progress: 70
    });
    
    // 7. generating 事件 - 进度 85%
    await delay(3000);
    onEvent('generating', {
      id: 'msg_007',
      content: '正在打包游戏文件...',
      progress: 85
    });
    
    // 8. generating 事件 - 进度 95%
    await delay(3000);
    onEvent('generating', {
      id: 'msg_008',
      content: '正在生成缩略图...',
      progress: 95
    });
    
    // 9. complete 事件（不需要 id，但需要 progress: 100）
    await delay(3000);
    const mockGameId = generateSnowflakeId(); // 使用雪花算法生成游戏ID
    const gameTitle = extractGameTitle(params.message);
    const completeData: CompleteEventData = {
      content: `太棒了！你的"${gameTitle}"已经创建完成，快来试玩吧！🎮`,
      gameId: mockGameId,
      sessionId: sessionId,
      htmlUrl: `http://localhost:8000/games/${mockGameId}/1/index.html`,
      version: 1,
      thumbnail: `http://localhost:8000/games/${mockGameId}/1/thumbnail.png`,
      title: gameTitle,
      description: params.message,
      orientation: params.orientation || 'horizontal',
      createdAt: Date.now(),
      progress: 100, // 固定为 100，表示完成
    };
    
    onEvent('complete', completeData);
    
    console.log('✅ Mock 流式对话完成');
    
  } catch (error) {
    console.error('❌ Mock 流式对话出错:', error);
    onEvent('error', {
      id: 'msg_error_001',
      error: error instanceof Error ? error.message : '未知错误',
      code: 9999,
      progress: 50, // 假设在50%进度时出错
    });
  }
};

/**
 * 从用户消息中提取游戏标题
 */
function extractGameTitle(message: string): string {
  // 简单的标题提取逻辑
  if (message.includes('跳跃')) return '跳跃大冒险';
  if (message.includes('射击')) return '太空射击';
  if (message.includes('赛车')) return '极速赛车';
  if (message.includes('解谜')) return '智力解谜';
  if (message.includes('飞机')) return '飞机大战';
  if (message.includes('消除')) return '消除大师';
  return '我的游戏';
}

/**
 * Mock 获取游戏素材列表
 */
export const mockGetGameAssets = async (
  gameId: number,
  version?: number
): Promise<ApiResponse<GetAssetsResponse>> => {
  console.log('🎭 使用 Mock 数据模拟获取素材');
  console.log('Game ID:', gameId);
  console.log('Version:', version);
  
  // 模拟网络延迟
  await delay(800);
  
  const actualVersion = version || 1;
  
  // 生成假数据
  const mockAssets = [
    {
      id: 1001,
      name: 'player_sprite.png',
      type: 'image' as const,
      url: `http://localhost:8000/games/${gameId}/${actualVersion}/assets/player_sprite.png`,
      thumbnail: `http://localhost:8000/games/${gameId}/${actualVersion}/assets/player_sprite_thumb.png`,
      size: 15360,
      width: 128,
      height: 128,
      format: 'png',
      createdAt: Date.now() - 3600000,
    },
    {
      id: 1002,
      name: 'background.png',
      type: 'image' as const,
      url: `http://localhost:8000/games/${gameId}/${actualVersion}/assets/background.png`,
      thumbnail: `http://localhost:8000/games/${gameId}/${actualVersion}/assets/background_thumb.png`,
      size: 51200,
      width: 800,
      height: 600,
      format: 'png',
      createdAt: Date.now() - 3600000,
    },
    {
      id: 1003,
      name: 'enemy_sprite.png',
      type: 'image' as const,
      url: `http://localhost:8000/games/${gameId}/${actualVersion}/assets/enemy_sprite.png`,
      thumbnail: `http://localhost:8000/games/${gameId}/${actualVersion}/assets/enemy_sprite_thumb.png`,
      size: 12288,
      width: 96,
      height: 96,
      format: 'png',
      createdAt: Date.now() - 3600000,
    },
    {
      id: 1004,
      name: 'background_music.mp3',
      type: 'audio' as const,
      url: `http://localhost:8000/games/${gameId}/${actualVersion}/assets/background_music.mp3`,
      size: 2048000,
      duration: 120,
      format: 'mp3',
      createdAt: Date.now() - 3600000,
    },
    {
      id: 1005,
      name: 'jump_sound.wav',
      type: 'audio' as const,
      url: `http://localhost:8000/games/${gameId}/${actualVersion}/assets/jump_sound.wav`,
      size: 32768,
      duration: 0.5,
      format: 'wav',
      createdAt: Date.now() - 3600000,
    },
    {
      id: 1006,
      name: 'coin_sprite.png',
      type: 'sprite' as const,
      url: `http://localhost:8000/games/${gameId}/${actualVersion}/assets/coin_sprite.png`,
      thumbnail: `http://localhost:8000/games/${gameId}/${actualVersion}/assets/coin_sprite_thumb.png`,
      size: 8192,
      width: 32,
      height: 32,
      format: 'png',
      createdAt: Date.now() - 3600000,
    },
  ];
  
  const totalSize = mockAssets.reduce((sum, asset) => sum + asset.size, 0);
  
  const response: ApiResponse<GetAssetsResponse> = {
    success: true,
    data: {
      gameId: gameId,
      version: actualVersion,
      assets: mockAssets,
      totalSize: totalSize,
      totalCount: mockAssets.length,
      assetsByType: {
        image: 3,
        audio: 2,
        sprite: 1,
        other: 0,
      },
    },
    msg: '获取成功（Mock数据）',
  };
  
  console.log('✅ Mock 素材数据返回:', response);
  
  return response;
};

/**
 * Mock API 对象
 */
export const mockApi = {
  streamChat: mockStreamChat,
  getGameAssets: mockGetGameAssets,
};

export default mockApi;

