# Electron 桌面应用 - 完整指南

## 📦 项目结构

```
code-generation/
├── electron/                    # Electron 相关代码
│   ├── main/                   # 主进程
│   │   └── index.ts           # Electron 主进程入口
│   ├── preload/               # 预加载脚本
│   │   └── index.ts           # 预加载脚本（安全桥接）
│   ├── resources/             # 应用资源（图标等）
│   ├── tsconfig.json          # Electron TypeScript 配置
│   └── README.md              # Electron 详细文档
├── scripts/                    # 构建和开发脚本
│   └── dev-electron.js        # 开发模式启动脚本
├── electron.vite.config.ts    # Electron 构建配置
├── electron-builder.json      # 打包配置
└── dist-electron/             # Electron 构建输出目录
```

## 🚀 快速开始

### 1. 安装依赖

项目已经配置好所有必要的依赖，如果还没有安装，请运行：

```bash
npm install
```

### 2. 开发模式

#### 方式一：仅在浏览器中运行（推荐开发 UI 时使用）

```bash
npm run dev
```

浏览器会自动打开 `http://localhost:12354`

#### 方式二：在 Electron 桌面应用中运行

```bash
# 第一步：在一个终端启动 Vite 开发服务器
npm run dev

# 第二步：在另一个终端构建并启动 Electron
npm run dev:electron
```

### 3. 生产构建

```bash
# 构建所有（React 应用 + Electron 主进程）
npm run build:all
```

### 4. 打包桌面应用

```bash
# 打包当前平台的应用
npm run package

# 或打包特定平台
npm run package:win    # Windows
npm run package:mac    # macOS
npm run package:linux  # Linux
```

打包后的应用在 `release/` 目录下。

## 🛠️ 可用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动 Vite 开发服务器（浏览器） |
| `npm run dev:electron` | 启动 Electron 开发模式 |
| `npm run build` | 构建 React 应用 |
| `npm run build:electron` | 构建 Electron 主进程 |
| `npm run build:all` | 构建所有（React + Electron） |
| `npm run package` | 打包桌面应用（当前平台） |
| `npm run package:win` | 打包 Windows 应用 |
| `npm run package:mac` | 打包 macOS 应用 |
| `npm run package:linux` | 打包 Linux 应用 |
| `npm run lint` | 运行代码检查 |

## 📝 配置说明

### package.json

关键配置项：

```json
{
  "main": "dist-electron/main/index.js",  // Electron 入口
  "type": "module",                        // ES Module 支持
  "author": "Kids Coding Team",           // 应用作者
  "version": "1.0.0"                      // 应用版本
}
```

### electron-builder.json

打包配置，包括：
- 应用 ID、名称
- 输出目录
- 不同平台的图标
- Windows NSIS 安装器配置
- macOS DMG 配置
- Linux AppImage/deb 配置

### vite.config.ts

关键配置：
- `base: './'` - 使用相对路径（Electron 必需）
- `server.open: false` - Electron 模式下不自动打开浏览器
- 代码分割优化

### electron.vite.config.ts

Electron 主进程和预加载脚本的构建配置：
- 输出格式：CommonJS
- 外部化 Node.js 模块
- 禁用浏览器兼容性处理

## 🔧 开发模式工作原理

### 开发流程

1. **Vite 开发服务器**启动在 `http://localhost:12354`
2. **Electron 主进程**构建后启动
3. Electron 窗口加载 Vite 开发服务器的 URL
4. 支持热更新（HMR）

### 文件监听

- **React 代码**：自动热更新（HMR）
- **Electron 主进程代码**：需要手动重启 Electron

## 📦 打包流程

### Windows 打包

```bash
npm run package:win
```

输出文件：
- `release/win-unpacked/` - 未打包的应用
- `release/代码游戏智能体 Setup 1.0.0.exe` - NSIS 安装器

### macOS 打包

```bash
npm run package:mac
```

输出文件：
- `release/mac/` - 应用包
- `release/代码游戏智能体-1.0.0.dmg` - DMG 镜像

### Linux 打包

```bash
npm run package:linux
```

输出文件：
- `release/代码游戏智能体-1.0.0.AppImage` - AppImage
- `release/代码游戏智能体_1.0.0_amd64.deb` - Debian 包

## 🎨 应用图标

### 准备图标文件

需要为不同平台准备图标：

1. **Windows**: `electron/resources/icon.ico` (256x256)
2. **macOS**: `electron/resources/icon.icns` (1024x1024)
3. **Linux**: `electron/resources/icon.png` (512x512)

### 生成图标

可以使用在线工具将 PNG 图片转换为不同格式：
- [Icon Converter](https://icon-converter.com/)
- [CloudConvert](https://cloudconvert.com/)

或使用命令行工具：

```bash
# 安装 electron-icon-maker
npm install -g electron-icon-maker

# 从 PNG 生成所有平台图标
electron-icon-maker --input=icon.png --output=electron/resources
```

## 🔐 安全性

### Context Isolation（上下文隔离）

- ✅ 已启用 `contextIsolation: true`
- ✅ 已禁用 `nodeIntegration: false`
- ✅ 使用 `preload` 脚本安全地暴露 API

### 预加载脚本

通过 `contextBridge` 暴露安全的 API：

```typescript
// electron/preload/index.ts
contextBridge.exposeInMainWorld('electronAPI', {
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  getAppPath: () => ipcRenderer.invoke('get-app-path'),
});
```

### 在渲染进程中使用

```typescript
// React 组件中
const version = await window.electronAPI.getAppVersion();
```

## 🐛 故障排查

### 问题 1：Electron 启动后白屏

**可能原因**：
1. Vite 开发服务器未启动
2. 端口被占用

**解决方案**：
```bash
# 确保 Vite 服务器在 12354 端口运行
npm run dev

# 在另一个终端启动 Electron
npm run dev:electron
```

### 问题 2：打包后应用无法启动

**可能原因**：
1. 路径配置错误
2. 缺少依赖

**解决方案**：
```bash
# 清理并重新构建
rm -rf dist dist-electron node_modules
npm install
npm run build:all
npm run package
```

### 问题 3：构建错误 "Module externalized"

**原因**：Node.js 模块没有正确外部化

**解决方案**：
已在 `electron.vite.config.ts` 中配置所有 Node.js 模块为 external。

### 问题 4：TypeScript 类型错误

**解决方案**：
```bash
# 重新安装类型定义
npm install --save-dev @types/node
```

## 📚 相关资源

- [Electron 官方文档](https://www.electronjs.org/docs)
- [Electron Builder 文档](https://www.electron.build/)
- [Vite 官方文档](https://vitejs.dev/)
- [React 官方文档](https://react.dev/)

## ✅ 检查清单

开发前确认：
- [ ] Node.js 版本 >= 18
- [ ] npm 依赖已安装
- [ ] Vite 开发服务器可以正常启动
- [ ] Electron 主进程可以成功构建

打包前确认：
- [ ] 已运行 `npm run build:all` 成功
- [ ] 准备好应用图标文件
- [ ] 更新了 `package.json` 中的版本号
- [ ] 测试了应用在目标平台上的运行

## 🎯 下一步

1. **添加应用图标**：准备并放置图标文件到 `electron/resources/`
2. **自定义窗口**：修改 `electron/main/index.ts` 调整窗口大小和属性
3. **添加菜单**：在主进程中添加应用菜单
4. **添加托盘图标**：实现系统托盘功能
5. **自动更新**：集成 electron-updater 实现自动更新

## 📞 技术支持

如有问题，请查看：
1. `electron/README.md` - Electron 详细文档
2. GitHub Issues
3. Electron 官方论坛

