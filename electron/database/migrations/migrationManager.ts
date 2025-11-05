/**
 * 数据库迁移管理器
 * 单一职责：管理数据库迁移脚本的执行
 */
import Database from 'better-sqlite3';
import { readFileSync } from 'fs';
import path from 'path';
import logger from '../../utils/logger';

/**
 * 迁移记录表
 */
const createMigrationTable = (db: Database.Database) => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      executed_at INTEGER NOT NULL
    )
  `);
};

/**
 * 获取已执行的迁移
 */
const getExecutedMigrations = (db: Database.Database): string[] => {
  const stmt = db.prepare('SELECT name FROM migrations ORDER BY id');
  const rows = stmt.all() as { name: string }[];
  return rows.map(row => row.name);
};

/**
 * 记录迁移执行
 */
const recordMigration = (db: Database.Database, name: string) => {
  const stmt = db.prepare('INSERT INTO migrations (name, executed_at) VALUES (?, ?)');
  stmt.run(name, Date.now());
};

/**
 * 执行迁移脚本
 */
export async function runMigrations(db: Database.Database): Promise<void> {
  try {
    logger.info('[Migration] 开始执行数据库迁移...');
    
    // 创建迁移记录表
    createMigrationTable(db);
    
    // 获取已执行的迁移
    const executed = getExecutedMigrations(db);
    logger.info(`[Migration] 已执行的迁移: ${executed.length} 个`);
    
    // 定义迁移文件列表（按顺序）
    const migrations = [
      '001-init.sql',
    ];
    
    // 执行未执行的迁移
    for (const migrationFile of migrations) {
      if (executed.includes(migrationFile)) {
        logger.debug(`[Migration] 跳过已执行的迁移: ${migrationFile}`);
        continue;
      }
      
      logger.info(`[Migration] 执行迁移: ${migrationFile}`);
      
      // 读取SQL文件
      const sqlPath = path.join(__dirname, migrationFile);
      const sql = readFileSync(sqlPath, 'utf-8');
      
      // 在事务中执行
      const transaction = db.transaction(() => {
        db.exec(sql);
        recordMigration(db, migrationFile);
      });
      
      transaction();
      
      logger.info(`[Migration] ✅ 迁移完成: ${migrationFile}`);
    }
    
    logger.info('[Migration] 所有迁移执行完成');
  } catch (error) {
    logger.error('[Migration] 迁移执行失败:', error);
    throw error;
  }
}







