/**
 * Electron 主进程入口
 * 单一职责：管理应用窗口和生命周期，初始化各项服务
 */
import { app, BrowserWindow, shell } from 'electron';
import path from 'path';
import { setupPaths } from '../utils/paths';
import { startLocalServer, stopLocalServer } from '../services/localServerService';
import { initDatabase, closeDatabase } from '../database/connection';
import { registerAllIpcHandlers } from '../ipc';
import logger from '../utils/logger';

// 开发环境判断
const isDev = process.env.NODE_ENV === 'development';
const VITE_DEV_SERVER_URL = process.env.VITE_DEV_SERVER_URL;

let mainWindow: BrowserWindow | null = null;

/**
 * 创建主窗口
 */
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1200,
    minHeight: 800,
    title: '代码游戏智能体',
    backgroundColor: '#E6F0FA',
    show: false, // 先不显示，等加载完成后再显示
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false,
      webSecurity: true,
    },
  });

  // 窗口准备好后显示并最大化，避免闪烁
  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
    mainWindow?.maximize(); // 最大化窗口（不是全屏）
    logger.info('[Window] 主窗口已显示');
  });

  // 加载应用
  if (VITE_DEV_SERVER_URL) {
    // 开发环境：加载 Vite 开发服务器
    mainWindow.loadURL(VITE_DEV_SERVER_URL);
    logger.info('[Window] 加载开发服务器:', VITE_DEV_SERVER_URL);
    // 注意：开发环境下不自动打开开发者工具，需要时按 F12 或 Ctrl+Shift+I
  } else {
    // 生产环境：加载构建后的文件
    const indexPath = path.join(__dirname, '../../dist/index.html');
    mainWindow.loadFile(indexPath);
    logger.info('[Window] 加载本地文件:', indexPath);
  }

  // 处理外部链接
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    // 在默认浏览器中打开外部链接
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url);
      logger.debug('[Window] 在外部浏览器打开链接:', url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  // 窗口关闭时清理引用
  mainWindow.on('closed', () => {
    mainWindow = null;
    logger.info('[Window] 主窗口已关闭');
  });
}

/**
 * 初始化应用
 */
async function initializeApp() {
  try {
    logger.info('='.repeat(60));
    logger.info('[App] 应用启动中...');
    logger.info('[App] 版本:', app.getVersion());
    logger.info('[App] 平台:', process.platform);
    logger.info('[App] 开发模式:', isDev);
    logger.info('='.repeat(60));
    
    // 1. 初始化路径系统
    logger.info('[App] Step 1/4: 初始化路径系统...');
    setupPaths();
    
    // 2. 初始化数据库
    logger.info('[App] Step 2/4: 初始化数据库...');
    await initDatabase();
    
    // 3. 启动本地HTTP服务
    logger.info('[App] Step 3/4: 启动本地HTTP服务...');
    await startLocalServer();
    
    // 4. 注册IPC处理器
    logger.info('[App] Step 4/4: 注册IPC handlers...');
    registerAllIpcHandlers();
    
    // 4. 创建窗口
    logger.info('[App] 创建主窗口...');
    createWindow();
    
    // 5. 清理旧日志
    logger.cleanOldLogs();
    
    logger.info('='.repeat(60));
    logger.info('[App] 应用启动成功！');
    logger.info('='.repeat(60));
  } catch (error) {
    logger.error('[App] 应用启动失败:', error);
    app.quit();
  }
}

/**
 * 应用准备就绪时初始化
 */
app.whenReady().then(() => {
  initializeApp();

  // macOS: 点击 Dock 图标时重新创建窗口
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
      logger.info('[App] 重新创建主窗口 (macOS activate)');
    }
  });
});

/**
 * 所有窗口关闭时退出应用（除了 macOS）
 */
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    logger.info('[App] 所有窗口已关闭，退出应用');
    app.quit();
  }
});

/**
 * 应用即将退出时清理资源
 */
app.on('before-quit', async () => {
  logger.info('[App] 应用即将退出，清理资源...');
  
  try {
    // 停止本地HTTP服务
    await stopLocalServer();
    
    // 关闭数据库连接
    closeDatabase();
    
    logger.info('[App] 资源清理完成');
  } catch (error) {
    logger.error('[App] 清理资源失败:', error);
  }
});

/**
 * 开发环境热更新处理
 */
if (isDev) {
  // 监听渲染进程的崩溃
  app.on('render-process-gone', (_event, _webContents, details) => {
    logger.error('[App] 渲染进程崩溃:', details);
  });
  
  // 未捕获的异常
  process.on('uncaughtException', (error) => {
    logger.error('[App] 未捕获的异常:', error);
  });
  
  // 未处理的Promise拒绝
  process.on('unhandledRejection', (reason) => {
    logger.error('[App] 未处理的Promise拒绝:', reason);
  });
}

