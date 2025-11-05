/**
 * 数据库连接管理
 * 单一职责：管理SQLite数据库连接和初始化
 */
import Database from 'better-sqlite3';
import { getPathManager } from '../utils/paths';
import logger from '../utils/logger';
import { runMigrations } from './migrations/migrationManager';

let db: Database.Database | null = null;

/**
 * 获取数据库连接
 */
export function getDatabase(): Database.Database {
  if (!db) {
    throw new Error('数据库未初始化，请先调用 initDatabase()');
  }
  return db;
}

/**
 * 初始化数据库
 */
export async function initDatabase(): Promise<void> {
  try {
    const pathManager = getPathManager();
    const dbPath = pathManager.dbFilePath;
    
    logger.info('[Database] 初始化数据库:', dbPath);
    
    // 创建数据库连接
    db = new Database(dbPath, {
      verbose: (message) => {
        // 开发环境输出SQL日志
        if (process.env.NODE_ENV === 'development') {
          logger.debug('[Database SQL]', message);
        }
      },
    });
    
    // 启用外键约束
    db.pragma('foreign_keys = ON');
    
    // 设置WAL模式（提高并发性能）
    db.pragma('journal_mode = WAL');
    
    logger.info('[Database] 数据库连接已建立');
    
    // 运行迁移脚本
    await runMigrations(db);
    
    logger.info('[Database] 数据库初始化完成');
  } catch (error) {
    logger.error('[Database] 数据库初始化失败:', error);
    throw error;
  }
}

/**
 * 关闭数据库连接
 */
export function closeDatabase(): void {
  if (db) {
    try {
      db.close();
      db = null;
      logger.info('[Database] 数据库连接已关闭');
    } catch (error) {
      logger.error('[Database] 关闭数据库连接失败:', error);
    }
  }
}

/**
 * 执行事务
 */
export function transaction<T>(fn: (db: Database.Database) => T): T {
  const database = getDatabase();
  return database.transaction(fn)(database);
}







