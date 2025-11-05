/**
 * 路径管理工具
 * 单一职责：管理应用的所有路径
 */
import { app } from 'electron';
import path from 'path';
import fs from 'fs';

/**
 * 应用路径配置
 */
export class PathManager {
  // 用户数据根目录
  public readonly userDataPath: string;
  
  // 数据库目录
  public readonly databasePath: string;
  public readonly dbFilePath: string;
  
  // 游戏存储目录
  public readonly gamesPath: string;
  
  // 模板目录
  public readonly templatesPath: string;
  
  // 素材目录
  public readonly assetsPath: string;
  
  // 缓存目录
  public readonly cachePath: string;
  
  // 日志目录
  public readonly logsPath: string;
  
  // 备份目录
  public readonly backupsPath: string;
  
  constructor() {
    // 获取用户数据目录
    this.userDataPath = app.getPath('userData');
    
    // 初始化各个子目录路径
    this.databasePath = path.join(this.userDataPath, 'database');
    this.dbFilePath = path.join(this.databasePath, 'app.db');
    
    this.gamesPath = path.join(this.userDataPath, 'games');
    this.templatesPath = path.join(this.userDataPath, 'templates');
    this.assetsPath = path.join(this.userDataPath, 'assets');
    this.cachePath = path.join(this.userDataPath, 'cache');
    this.logsPath = path.join(this.userDataPath, 'logs');
    this.backupsPath = path.join(this.userDataPath, 'backups');
  }
  
  /**
   * 初始化所有目录
   */
  public initializeDirectories(): void {
    const directories = [
      this.databasePath,
      this.gamesPath,
      this.templatesPath,
      path.join(this.assetsPath, 'images'),
      path.join(this.assetsPath, 'audio'),
      path.join(this.assetsPath, 'sprites'),
      path.join(this.cachePath, 'ai-responses'),
      path.join(this.cachePath, 'temp'),
      this.logsPath,
      this.backupsPath,
    ];
    
    directories.forEach(dir => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        console.log(`创建目录: ${dir}`);
      }
    });
  }
  
  /**
   * 获取游戏目录路径
   */
  public getGamePath(gameId: number): string {
    return path.join(this.gamesPath, gameId.toString());
  }
  
  /**
   * 获取游戏版本目录路径
   */
  public getGameVersionPath(gameId: number, version: number): string {
    return path.join(this.getGamePath(gameId), 'versions', `v${version}`);
  }
  
  /**
   * 获取游戏素材目录路径
   */
  public getGameAssetsPath(gameId: number, version: number): string {
    return path.join(this.getGameVersionPath(gameId, version), 'assets');
  }
  
  /**
   * 获取缩略图路径
   */
  public getThumbnailPath(gameId: number, version: number): string {
    return path.join(this.getGameVersionPath(gameId, version), 'thumbnail.png');
  }
  
  /**
   * 获取游戏HTML文件路径
   */
  public getGameHtmlPath(gameId: number, version: number): string {
    return path.join(this.getGameVersionPath(gameId, version), 'index.html');
  }
  
  /**
   * 获取游戏JS文件路径
   */
  public getGameJsPath(gameId: number, version: number): string {
    return path.join(this.getGameVersionPath(gameId, version), 'game.js');
  }
  
  /**
   * 获取游戏元数据文件路径
   */
  public getGameMetadataPath(gameId: number): string {
    return path.join(this.getGamePath(gameId), 'metadata.json');
  }
}

// 创建单例
let pathManager: PathManager | null = null;

/**
 * 获取路径管理器实例
 */
export function getPathManager(): PathManager {
  if (!pathManager) {
    pathManager = new PathManager();
  }
  return pathManager;
}

/**
 * 初始化路径系统
 */
export function setupPaths(): void {
  const manager = getPathManager();
  manager.initializeDirectories();
  console.log('路径系统初始化完成');
  console.log('用户数据目录:', manager.userDataPath);
}







