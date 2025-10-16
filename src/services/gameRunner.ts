/**
 * 游戏运行服务
 * 单一职责：负责在iframe中运行Phaser游戏
 */
import { GAME_SANDBOX_TEMPLATE } from '@/utils/constants';

/**
 * 生成游戏沙箱HTML
 * @param gameCode 游戏JS代码
 * @returns 完整的HTML字符串
 */
export const generateGameHTML = (gameCode: string): string => {
  return GAME_SANDBOX_TEMPLATE.replace('{{GAME_CODE}}', gameCode);
};

/**
 * 在iframe中加载游戏
 * @param iframe iframe元素引用
 * @param gameCode 游戏代码
 */
export const loadGameInIframe = (
  iframe: HTMLIFrameElement,
  gameCode: string
): void => {
  const html = generateGameHTML(gameCode);
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  
  iframe.src = url;
  
  // 清理旧的 blob URL
  iframe.onload = () => {
    URL.revokeObjectURL(url);
  };
};

/**
 * 重新加载游戏（刷新iframe）
 * @param iframe iframe元素引用
 */
export const reloadGame = (iframe: HTMLIFrameElement): void => {
  if (iframe.src) {
    iframe.src = iframe.src; // 触发重新加载
  }
};

/**
 * 清空游戏
 * @param iframe iframe元素引用
 */
export const clearGame = (iframe: HTMLIFrameElement): void => {
  iframe.src = 'about:blank';
};

/**
 * 监听游戏错误
 * @param iframe iframe元素引用
 * @param onError 错误回调
 */
export const setupGameErrorHandler = (
  iframe: HTMLIFrameElement,
  onError: (error: string) => void
): void => {
  iframe.onerror = (event) => {
    console.error('Game loading error:', event);
    onError('游戏加载失败');
  };
  
  // 监听iframe内部的错误
  iframe.onload = () => {
    try {
      iframe.contentWindow?.addEventListener('error', (event) => {
        console.error('Game runtime error:', event.error);
        onError(`游戏运行错误: ${event.error?.message || '未知错误'}`);
      });
    } catch (e) {
      // 跨域限制可能导致无法访问contentWindow
      console.warn('Cannot access iframe content window:', e);
    }
  };
};



