/**
 * API 使用示例
 * 演示如何正确使用两个核心接口
 */
import { gameApi } from './api';
import { generateSnowflakeId } from '@shared/utils/snowflake';
import type { 
  CompleteEventData, 
  GeneratingEventData, 
  ThinkingEventData,
  MessageEventData,
  ErrorEventData 
} from '@/types/api';

// ==================== 示例1: 流式对话生成游戏 ====================

/**
 * 示例：创建一个新游戏
 */
export async function exampleCreateGame() {
  // 生成会话ID（使用雪花算法）
  const sessionId = generateSnowflakeId();
  
  // 准备请求参数
  const params = {
    message: '我想做一个小猫跳跃游戏，要有可爱的小猫角色和障碍物',
    orientation: 'horizontal' as const,
    gameContext: {
      isTemplate: false,
      gameConfig: {
        gameType: 'platform' as const,
        gameStyle: 'cute' as const,
        gameControl: 'keyboard' as const,
      }
    }
  };
  
  try {
    await gameApi.streamChat(sessionId, params, (event, data) => {
      console.log('收到SSE事件:', event, data);
      
      // 根据不同事件类型处理
      switch (event) {
        case 'thinking':
          // AI正在思考
          const thinkingData = data as ThinkingEventData;
          console.log('💭 AI思考:', thinkingData.content);
          // 可以在UI上显示思考过程
          break;
          
        case 'generating':
          // 代码生成中
          const generatingData = data as GeneratingEventData;
          console.log(`⚙️ 生成进度: ${generatingData.progress}% - ${generatingData.content}`);
          // 可以更新进度条
          break;
          
        case 'message':
          // AI向用户说明
          const messageData = data as MessageEventData;
          console.log('💬 AI消息:', messageData.content);
          // 可以在聊天面板显示消息
          break;
          
        case 'complete':
          // 游戏生成完成
          const completeData = data as CompleteEventData;
          console.log('✅ 游戏生成完成!');
          console.log('游戏ID:', completeData.gameId);
          console.log('游戏URL:', completeData.htmlUrl);
          console.log('版本:', completeData.version);
          console.log('标题:', completeData.title);
          console.log('描述:', completeData.description);
          
          // 这里可以：
          // 1. 保存游戏信息到状态管理
          // 2. 在游戏面板加载游戏
          // 3. 添加到游戏历史
          break;
          
        case 'error':
          // 发生错误
          const errorData = data as ErrorEventData;
          console.error('❌ 错误:', errorData.error, '错误码:', errorData.code);
          // 显示错误提示
          break;
          
        default:
          console.warn('未知事件类型:', event);
      }
    });
    
    console.log('流式对话完成');
    
  } catch (error) {
    console.error('调用API失败:', error);
  }
}

/**
 * 示例：修改已有游戏
 */
export async function exampleModifyGame(gameId: number, currentVersion: number) {
  const sessionId = generateSnowflakeId(); // 使用雪花算法生成会话ID
  
  const params = {
    message: '让小猫跳得更高，并增加双跳功能',
    orientation: 'horizontal' as const,
    gameContext: {
      gameId: gameId,           // 传入已有游戏ID
      gameVersion: currentVersion, // 当前版本号
      isTemplate: false,
      gameConfig: {
        gameType: 'platform' as const,
        gameStyle: 'cute' as const,
        gameControl: 'keyboard' as const,
      }
    }
  };
  
  try {
    await gameApi.streamChat(sessionId, params, (event, data) => {
      // 处理逻辑同上
      if (event === 'complete') {
        const completeData = data as CompleteEventData;
        console.log(`游戏已更新到版本 ${completeData.version}`);
      }
    });
  } catch (error) {
    console.error('修改游戏失败:', error);
  }
}

/**
 * 示例：带图片素材创建游戏
 */
export async function exampleCreateGameWithImages(imageFiles: File[]) {
  const sessionId = generateSnowflakeId(); // 使用雪花算法生成会话ID
  
  const params = {
    message: '用我上传的这些图片创建一个横版射击游戏',
    orientation: 'horizontal' as const,
    images: imageFiles, // 传入图片文件数组
    gameContext: {
      isTemplate: false,
      gameConfig: {
        gameType: 'action' as const,
        gameStyle: 'pixel' as const,
        gameControl: 'keyboard' as const,
      }
    }
  };
  
  try {
    await gameApi.streamChat(sessionId, params, (event, data) => {
      // 处理逻辑同上（此处简化，实际使用时应完整处理所有事件）
      console.log('SSE事件:', event, data);
    });
  } catch (error) {
    console.error('创建游戏失败:', error);
  }
}

// ==================== 示例2: 获取游戏素材列表 ====================

/**
 * 示例：获取游戏的最新版本素材
 */
export async function exampleGetLatestAssets(gameId: number) {
  try {
    const response = await gameApi.getGameAssets(gameId);
    
    if (response.success) {
      const { data } = response;
      console.log('游戏ID:', data.gameId);
      console.log('版本:', data.version);
      console.log('素材总数:', data.totalCount);
      console.log('素材总大小:', (data.totalSize / 1024 / 1024).toFixed(2), 'MB');
      console.log('素材分布:', data.assetsByType);
      
      // 遍历素材
      data.assets.forEach((asset) => {
        console.log(`- ${asset.name} (${asset.type}): ${asset.url}`);
      });
      
      return data;
    } else {
      console.error('获取素材失败:', response.msg);
      return null;
    }
  } catch (error) {
    console.error('API调用失败:', error);
    return null;
  }
}

/**
 * 示例：获取游戏指定版本的素材
 */
export async function exampleGetVersionAssets(gameId: number, version: number) {
  try {
    const response = await gameApi.getGameAssets(gameId, version);
    
    if (response.success) {
      console.log(`游戏 ${gameId} 版本 ${version} 的素材:`);
      console.log('素材列表:', response.data.assets);
      return response.data;
    } else {
      console.error('获取素材失败:', response.msg);
      return null;
    }
  } catch (error) {
    console.error('API调用失败:', error);
    return null;
  }
}

/**
 * 示例：筛选特定类型的素材
 */
export async function exampleFilterAssetsByType(gameId: number, assetType: 'image' | 'audio') {
  try {
    const response = await gameApi.getGameAssets(gameId);
    
    if (response.success) {
      const { data } = response;
      const filteredAssets = data.assets.filter(
        (asset) => asset.type === assetType
      );
      
      console.log(`${assetType} 类型的素材 (共${filteredAssets.length}个):`, filteredAssets);
      return filteredAssets;
    }
    
    return [];
  } catch (error) {
    console.error('获取素材失败:', error);
    return [];
  }
}

// ==================== 在组件中的实际使用 ====================

/**
 * React组件中的使用示例
 * 注意：这是一个示例函数，实际使用时需要在组件中调用
 */
export async function componentUsageExample(message: string) {
  const sessionId = generateSnowflakeId(); // 使用雪花算法生成会话ID
  
  try {
    await gameApi.streamChat(
      sessionId,
      {
        message,
        orientation: 'horizontal',
        gameContext: {
          isTemplate: false,
          gameConfig: {
            gameType: 'platform',
            gameStyle: 'cute',
            gameControl: 'keyboard',
          }
        }
      },
      (event, data) => {
        // 在这里更新UI状态
        switch (event) {
          case 'thinking':
          case 'generating':
          case 'message':
            // 添加消息到聊天面板
            console.log('收到消息:', data);
            // addMessage({ role: 'assistant', content: data.content });
            break;
            
          case 'complete':
            // 游戏生成完成
            console.log('游戏生成完成:', data);
            // setCurrentGame(data);
            // navigate('/play');
            break;
            
          case 'error':
            // 显示错误提示
            console.error('发生错误:', data);
            // showError(data.error);
            break;
        }
      }
    );
  } catch (error) {
    console.error('发送消息失败:', error);
  }
}

// ==================== 导出示例函数 ====================

export const apiExamples = {
  createGame: exampleCreateGame,
  modifyGame: exampleModifyGame,
  createGameWithImages: exampleCreateGameWithImages,
  getLatestAssets: exampleGetLatestAssets,
  getVersionAssets: exampleGetVersionAssets,
  filterAssetsByType: exampleFilterAssetsByType,
};

