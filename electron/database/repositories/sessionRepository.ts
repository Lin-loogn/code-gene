/**
 * 会话数据访问层
 * 单一职责：封装会话和消息表的数据库操作
 */
import { getDatabase } from '../connection';
import type { Session, Message, CreateSessionInput, CreateMessageInput } from '../models/session';
import logger from '../../utils/logger';

export class SessionRepository {
  /**
   * 创建会话
   */
  create(input: CreateSessionInput): Session {
    const db = getDatabase();
    const now = Date.now();
    
    const stmt = db.prepare(`
      INSERT INTO sessions (id, user_id, game_id, title, message_count, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    
    stmt.run(
      input.id,
      input.userId,
      input.gameId || null,
      input.title || null,
      0,
      now,
      now
    );
    
    logger.debug(`[SessionRepository] 创建会话: ${input.id}`);
    
    return this.findById(input.id)!;
  }
  
  /**
   * 根据ID查询会话
   */
  findById(sessionId: number): Session | null {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM sessions WHERE id = ?');
    const row = stmt.get(sessionId) as any;
    
    return row ? this.mapRowToSession(row) : null;
  }
  
  /**
   * 查询用户的所有会话
   */
  findByUserId(userId: number): Session[] {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM sessions WHERE user_id = ? ORDER BY updated_at DESC');
    const rows = stmt.all(userId) as any[];
    
    return rows.map(row => this.mapRowToSession(row));
  }
  
  /**
   * 更新会话
   */
  update(sessionId: number, updates: { title?: string; gameId?: number }): Session | null {
    const db = getDatabase();
    const fields: string[] = [];
    const params: any[] = [];
    
    if (updates.title !== undefined) {
      fields.push('title = ?');
      params.push(updates.title);
    }
    
    if (updates.gameId !== undefined) {
      fields.push('game_id = ?');
      params.push(updates.gameId);
    }
    
    if (fields.length === 0) {
      return this.findById(sessionId);
    }
    
    fields.push('updated_at = ?');
    params.push(Date.now());
    params.push(sessionId);
    
    const sql = `UPDATE sessions SET ${fields.join(', ')} WHERE id = ?`;
    const stmt = db.prepare(sql);
    stmt.run(...params);
    
    return this.findById(sessionId);
  }
  
  /**
   * 删除会话
   */
  delete(sessionId: number): boolean {
    const db = getDatabase();
    const stmt = db.prepare('DELETE FROM sessions WHERE id = ?');
    const result = stmt.run(sessionId);
    
    logger.debug(`[SessionRepository] 删除会话: ${sessionId}`);
    
    return result.changes > 0;
  }
  
  /**
   * 创建消息
   */
  createMessage(input: CreateMessageInput): Message {
    const db = getDatabase();
    
    const stmt = db.prepare(`
      INSERT INTO messages (id, session_id, role, content, event_type, progress, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    
    stmt.run(
      input.id,
      input.sessionId,
      input.role,
      input.content,
      input.eventType || null,
      input.progress || 0,
      Date.now()
    );
    
    // 更新会话的消息数量
    db.prepare('UPDATE sessions SET message_count = message_count + 1, updated_at = ? WHERE id = ?')
      .run(Date.now(), input.sessionId);
    
    return this.findMessageById(input.id)!;
  }
  
  /**
   * 根据ID查询消息
   */
  findMessageById(messageId: string): Message | null {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM messages WHERE id = ?');
    const row = stmt.get(messageId) as any;
    
    return row ? this.mapRowToMessage(row) : null;
  }
  
  /**
   * 查询会话的所有消息
   */
  findMessagesBySessionId(sessionId: number): Message[] {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM messages WHERE session_id = ? ORDER BY created_at ASC');
    const rows = stmt.all(sessionId) as any[];
    
    return rows.map(row => this.mapRowToMessage(row));
  }
  
  /**
   * 映射数据库行到会话对象
   */
  private mapRowToSession(row: any): Session {
    return {
      id: row.id,
      userId: row.user_id,
      gameId: row.game_id,
      title: row.title,
      messageCount: row.message_count,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }
  
  /**
   * 映射数据库行到消息对象
   */
  private mapRowToMessage(row: any): Message {
    return {
      id: row.id,
      sessionId: row.session_id,
      role: row.role,
      content: row.content,
      eventType: row.event_type,
      progress: row.progress,
      createdAt: row.created_at,
    };
  }
}







