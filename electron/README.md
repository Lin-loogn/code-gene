# Electron 桌面应用

## 📋 目录结构

```
electron/
├── main/                 # 主进程
│   └── index.ts         # Electron 主进程入口
├── preload/             # 预加载脚本
│   └── index.ts         # 预加载脚本，暴露安全的 API
├── resources/           # 应用资源
│   ├── icon.ico        # Windows 图标
│   ├── icon.icns       # macOS 图标
│   └── icon.png        # Linux 图标
├── tsconfig.json        # Electron TypeScript 配置
└── README.md           # 本文档
```

## 🚀 开发

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发模式

```bash
# 仅启动 Web 开发服务器（浏览器）
npm run dev

# 启动 Electron 桌面应用（需要先构建 Electron 主进程）
npm run dev:electron
```

### 3. 开发流程

- 修改 React 代码后会自动热更新
- 修改 Electron 主进程代码后需要重启应用
- 开发者工具会自动打开

## 📦 构建和打包

### 1. 构建应用

```bash
# 构建 React 应用
npm run build

# 构建 Electron 主进程
npm run build:electron

# 构建所有（React + Electron）
npm run build:all
```

### 2. 打包桌面应用

```bash
# 打包适用于当前平台
npm run package

# 打包 Windows 版本
npm run package:win

# 打包 macOS 版本
npm run package:mac

# 打包 Linux 版本
npm run package:linux
```

打包后的应用在 `release` 目录下。

## 🏗️ 架构说明

### 主进程 (Main Process)

- **文件**: `electron/main/index.ts`
- **职责**: 
  - 创建和管理应用窗口
  - 处理应用生命周期
  - 与操作系统交互
  - 处理 IPC 通信

### 预加载脚本 (Preload Script)

- **文件**: `electron/preload/index.ts`
- **职责**:
  - 在渲染进程和主进程之间搭建安全的桥梁
  - 暴露受限的 Node.js API 给渲染进程
  - 使用 `contextBridge` 确保安全性

### 渲染进程 (Renderer Process)

- **文件**: `src/` 目录下的所有 React 代码
- **职责**:
  - 渲染用户界面
  - 处理用户交互
  - 通过预加载脚本与主进程通信

## 🔧 配置文件

- **electron.vite.config.ts**: Electron 主进程和预加载脚本的 Vite 构建配置
- **electron-builder.json**: Electron Builder 打包配置
- **vite.config.ts**: React 应用的 Vite 构建配置（已适配 Electron）

## 📝 注意事项

1. **相对路径**: Electron 需要使用相对路径，vite.config.ts 中已设置 `base: './'`
2. **开发者工具**: 开发模式下会自动打开，生产环境不会
3. **窗口大小**: 默认 1400x900，最小 1200x800
4. **图标**: 需要准备不同平台的图标文件并放在 `electron/resources/` 目录
5. **安全性**: 使用 `contextIsolation` 和 `nodeIntegration: false` 确保安全

## 🎯 IPC 通信示例

### 主进程 (electron/main/index.ts)

```typescript
ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});
```

### 预加载脚本 (electron/preload/index.ts)

```typescript
contextBridge.exposeInMainWorld('electronAPI', {
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
});
```

### 渲染进程 (React)

```typescript
// 使用 TypeScript 时有类型提示
const version = await window.electronAPI.getAppVersion();
```

## 🐛 故障排查

### 问题：Electron 启动后白屏

**解决方案**：
1. 检查 Vite 开发服务器是否正常启动
2. 检查 `VITE_DEV_SERVER_URL` 环境变量是否正确
3. 打开开发者工具查看控制台错误

### 问题：打包失败

**解决方案**：
1. 确保已运行 `npm run build:all`
2. 检查 `electron-builder.json` 配置
3. 确保图标文件存在

### 问题：模块找不到

**解决方案**：
1. 重新安装依赖 `npm install`
2. 清除缓存 `rm -rf node_modules dist dist-electron`
3. 重新构建 `npm run build:all`

## 📚 相关资源

- [Electron 官方文档](https://www.electronjs.org/docs)
- [Electron Builder 文档](https://www.electron.build/)
- [Vite 官方文档](https://vitejs.dev/)

