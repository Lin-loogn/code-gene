/**
 * 游戏数据访问层
 * 单一职责：封装游戏表的数据库操作
 */
import { getDatabase } from '../connection';
import type { Game, GameVersion, CreateGameInput, UpdateGameInput } from '../models/game';
import logger from '../../utils/logger';

export class GameRepository {
  /**
   * 创建游戏记录
   */
  create(input: CreateGameInput): Game {
    const db = getDatabase();
    const now = Date.now();
    
    const stmt = db.prepare(`
      INSERT INTO games (
        id, user_id, title, description, game_type, game_style,
        orientation, current_version, thumbnail, file_path,
        is_template, play_count, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    stmt.run(
      input.id,
      input.userId,
      input.title,
      input.description || null,
      input.gameType || null,
      input.gameStyle || null,
      input.orientation,
      1, // currentVersion
      input.thumbnail || null,
      input.filePath,
      input.isTemplate ? 1 : 0,
      0, // playCount
      now,
      now
    );
    
    logger.debug(`[GameRepository] 创建游戏: ${input.id}`);
    
    return this.findById(input.id)!;
  }
  
  /**
   * 根据ID查询游戏
   */
  findById(gameId: number): Game | null {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM games WHERE id = ?');
    const row = stmt.get(gameId) as any;
    
    return row ? this.mapRowToGame(row) : null;
  }
  
  /**
   * 查询所有游戏
   */
  findAll(filter?: {
    userId?: number;
    gameType?: string;
    isTemplate?: boolean;
    limit?: number;
    offset?: number;
  }): Game[] {
    const db = getDatabase();
    let sql = 'SELECT * FROM games WHERE 1=1';
    const params: any[] = [];
    
    if (filter?.userId) {
      sql += ' AND user_id = ?';
      params.push(filter.userId);
    }
    
    if (filter?.gameType) {
      sql += ' AND game_type = ?';
      params.push(filter.gameType);
    }
    
    if (filter?.isTemplate !== undefined) {
      sql += ' AND is_template = ?';
      params.push(filter.isTemplate ? 1 : 0);
    }
    
    sql += ' ORDER BY created_at DESC';
    
    if (filter?.limit) {
      sql += ' LIMIT ?';
      params.push(filter.limit);
      
      if (filter?.offset) {
        sql += ' OFFSET ?';
        params.push(filter.offset);
      }
    }
    
    const stmt = db.prepare(sql);
    const rows = stmt.all(...params) as any[];
    
    return rows.map(row => this.mapRowToGame(row));
  }
  
  /**
   * 更新游戏
   */
  update(gameId: number, input: UpdateGameInput): Game | null {
    const db = getDatabase();
    const fields: string[] = [];
    const params: any[] = [];
    
    if (input.title !== undefined) {
      fields.push('title = ?');
      params.push(input.title);
    }
    
    if (input.description !== undefined) {
      fields.push('description = ?');
      params.push(input.description);
    }
    
    if (input.gameType !== undefined) {
      fields.push('game_type = ?');
      params.push(input.gameType);
    }
    
    if (input.gameStyle !== undefined) {
      fields.push('game_style = ?');
      params.push(input.gameStyle);
    }
    
    if (input.thumbnail !== undefined) {
      fields.push('thumbnail = ?');
      params.push(input.thumbnail);
    }
    
    if (input.currentVersion !== undefined) {
      fields.push('current_version = ?');
      params.push(input.currentVersion);
    }
    
    if (input.playCount !== undefined) {
      fields.push('play_count = ?');
      params.push(input.playCount);
    }
    
    if (fields.length === 0) {
      return this.findById(gameId);
    }
    
    fields.push('updated_at = ?');
    params.push(Date.now());
    params.push(gameId);
    
    const sql = `UPDATE games SET ${fields.join(', ')} WHERE id = ?`;
    const stmt = db.prepare(sql);
    stmt.run(...params);
    
    logger.debug(`[GameRepository] 更新游戏: ${gameId}`);
    
    return this.findById(gameId);
  }
  
  /**
   * 删除游戏
   */
  delete(gameId: number): boolean {
    const db = getDatabase();
    const stmt = db.prepare('DELETE FROM games WHERE id = ?');
    const result = stmt.run(gameId);
    
    logger.debug(`[GameRepository] 删除游戏: ${gameId}`);
    
    return result.changes > 0;
  }
  
  /**
   * 增加游玩次数
   */
  incrementPlayCount(gameId: number): void {
    const db = getDatabase();
    const stmt = db.prepare('UPDATE games SET play_count = play_count + 1 WHERE id = ?');
    stmt.run(gameId);
  }
  
  /**
   * 创建游戏版本
   */
  createVersion(gameId: number, version: number, filePath: string, thumbnail?: string, changelog?: string): GameVersion {
    const db = getDatabase();
    const stmt = db.prepare(`
      INSERT INTO game_versions (game_id, version, file_path, thumbnail, changelog, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    
    const info = stmt.run(gameId, version, filePath, thumbnail || null, changelog || null, Date.now());
    
    logger.debug(`[GameRepository] 创建游戏版本: ${gameId} v${version}`);
    
    return {
      id: info.lastInsertRowid as number,
      gameId,
      version,
      filePath,
      thumbnail,
      changelog,
      createdAt: Date.now(),
    };
  }
  
  /**
   * 获取游戏的所有版本
   */
  getVersions(gameId: number): GameVersion[] {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM game_versions WHERE game_id = ? ORDER BY version DESC');
    const rows = stmt.all(gameId) as any[];
    
    return rows.map(row => ({
      id: row.id,
      gameId: row.game_id,
      version: row.version,
      filePath: row.file_path,
      thumbnail: row.thumbnail,
      changelog: row.changelog,
      createdAt: row.created_at,
    }));
  }
  
  /**
   * 映射数据库行到游戏对象
   */
  private mapRowToGame(row: any): Game {
    return {
      id: row.id,
      userId: row.user_id,
      title: row.title,
      description: row.description,
      gameType: row.game_type,
      gameStyle: row.game_style,
      orientation: row.orientation,
      currentVersion: row.current_version,
      thumbnail: row.thumbnail,
      filePath: row.file_path,
      isTemplate: Boolean(row.is_template),
      playCount: row.play_count,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }
}







