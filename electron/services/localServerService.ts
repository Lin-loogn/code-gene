/**
 * 本地HTTP服务
 * 单一职责：提供本地HTTP服务用于加载游戏
 */
import express, { Application, Request, Response, NextFunction } from 'express';
import { Server } from 'http';
import { getPathManager } from '../utils/paths';
import logger from '../utils/logger';

export class LocalServerService {
  private app: Application;
  private server: Server | null = null;
  private port: number;
  private isRunning = false;
  
  constructor(port: number = 3456) {
    this.port = port;
    this.app = express();
    this.setupMiddleware();
    this.setupRoutes();
  }
  
  /**
   * 配置中间件
   */
  private setupMiddleware(): void {
    // 启用CORS（允许游戏内资源加载）
    this.app.use((_req: Request, res: Response, next: NextFunction) => {
      res.header('Access-Control-Allow-Origin', '*');
      res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.header('Access-Control-Allow-Headers', 'Content-Type');
      next();
    });
    
    // 日志中间件
    this.app.use((req: Request, _res: Response, next: NextFunction) => {
      logger.debug(`[LocalServer] ${req.method} ${req.url}`);
      next();
    });
  }
  
  /**
   * 配置路由
   */
  private setupRoutes(): void {
    const pathManager = getPathManager();
    
    // 静态文件服务：游戏目录
    this.app.use('/games', express.static(pathManager.gamesPath, {
      setHeaders: (res: Response, filePath: string) => {
        // 设置正确的MIME类型
        if (filePath.endsWith('.js')) {
          res.setHeader('Content-Type', 'application/javascript');
        } else if (filePath.endsWith('.html')) {
          res.setHeader('Content-Type', 'text/html');
        } else if (filePath.endsWith('.png')) {
          res.setHeader('Content-Type', 'image/png');
        } else if (filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) {
          res.setHeader('Content-Type', 'image/jpeg');
        } else if (filePath.endsWith('.mp3')) {
          res.setHeader('Content-Type', 'audio/mpeg');
        } else if (filePath.endsWith('.wav')) {
          res.setHeader('Content-Type', 'audio/wav');
        }
      }
    }));
    
    // 静态文件服务：模板目录
    this.app.use('/templates', express.static(pathManager.templatesPath));
    
    // 静态文件服务：素材目录
    this.app.use('/assets', express.static(pathManager.assetsPath));
    
    // 健康检查接口
    this.app.get('/health', (_req: Request, res: Response) => {
      res.json({
        status: 'ok',
        port: this.port,
        timestamp: Date.now(),
      });
    });
    
    // 404 处理
    this.app.use((req: Request, res: Response) => {
      logger.warn(`[LocalServer] 404: ${req.url}`);
      res.status(404).json({
        error: 'Not Found',
        path: req.url,
      });
    });
  }
  
  /**
   * 启动服务
   */
  public async start(): Promise<void> {
    if (this.isRunning) {
      logger.warn('[LocalServer] 服务已在运行');
      return;
    }
    
    return new Promise((resolve, reject) => {
      try {
        const server = this.app.listen(this.port, () => {
          this.isRunning = true;
          logger.info(`[LocalServer] 本地HTTP服务启动成功: http://localhost:${this.port}`);
          resolve();
        });
        
        server.on('error', (error: any) => {
          if (error.code === 'EADDRINUSE') {
            logger.error(`[LocalServer] 端口 ${this.port} 已被占用`);
            reject(new Error(`端口 ${this.port} 已被占用`));
          } else {
            logger.error('[LocalServer] 服务启动失败:', error);
            reject(error);
          }
        });
        
        // 保存server引用
        this.server = server;
      } catch (error) {
        logger.error('[LocalServer] 启动服务时发生错误:', error);
        reject(error);
      }
    });
  }
  
  /**
   * 停止服务
   */
  public async stop(): Promise<void> {
    if (!this.server || !this.isRunning) {
      logger.warn('[LocalServer] 服务未运行');
      return;
    }
    
    return new Promise<void>((resolve, reject) => {
      if (!this.server) {
        resolve();
        return;
      }
      
      this.server.close((error) => {
        if (error) {
          logger.error('[LocalServer] 停止服务失败:', error);
          reject(error);
        } else {
          this.isRunning = false;
          logger.info('[LocalServer] 本地HTTP服务已停止');
          resolve();
        }
      });
    });
  }
  
  /**
   * 获取游戏URL
   */
  public getGameUrl(gameId: number, version: number): string {
    return `http://localhost:${this.port}/games/${gameId}/versions/v${version}/index.html`;
  }
  
  /**
   * 获取缩略图URL
   */
  public getThumbnailUrl(gameId: number, version: number): string {
    return `http://localhost:${this.port}/games/${gameId}/versions/v${version}/thumbnail.png`;
  }
  
  /**
   * 检查服务是否运行
   */
  public isServerRunning(): boolean {
    return this.isRunning;
  }
  
  /**
   * 获取端口号
   */
  public getPort(): number {
    return this.port;
  }
}

// 创建单例
let localServer: LocalServerService | null = null;

/**
 * 获取本地服务实例
 */
export function getLocalServer(): LocalServerService {
  if (!localServer) {
    localServer = new LocalServerService();
  }
  return localServer;
}

/**
 * 启动本地HTTP服务
 */
export async function startLocalServer(): Promise<void> {
  const server = getLocalServer();
  await server.start();
}

/**
 * 停止本地HTTP服务
 */
export async function stopLocalServer(): Promise<void> {
  const server = getLocalServer();
  await server.stop();
}

