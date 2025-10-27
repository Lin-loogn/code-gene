/**
 * Electron 主进程入口
 * 单一职责：管理应用窗口和生命周期
 */
import { app, BrowserWindow, ipcMain, shell } from 'electron';
import path from 'path';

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
  });

  // 加载应用
  if (VITE_DEV_SERVER_URL) {
    // 开发环境：加载 Vite 开发服务器
    mainWindow.loadURL(VITE_DEV_SERVER_URL);
    // 注意：开发环境下不自动打开开发者工具，需要时按 F12 或 Ctrl+Shift+I
  } else {
    // 生产环境：加载构建后的文件
    mainWindow.loadFile(path.join(__dirname, '../../dist/index.html'));
  }

  // 处理外部链接
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    // 在默认浏览器中打开外部链接
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  // 窗口关闭时清理引用
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

/**
 * 应用准备就绪时创建窗口
 */
app.whenReady().then(() => {
  createWindow();

  // macOS: 点击 Dock 图标时重新创建窗口
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

/**
 * 所有窗口关闭时退出应用（除了 macOS）
 */
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

/**
 * IPC 通信示例
 * 可以在这里添加主进程和渲染进程的通信逻辑
 */
ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});

ipcMain.handle('get-app-path', () => {
  return app.getPath('userData');
});

/**
 * 开发环境热更新处理
 */
if (isDev) {
  // 监听渲染进程的崩溃
  app.on('render-process-gone', (_event, _webContents, details) => {
    console.error('渲染进程崩溃:', details);
  });
}

