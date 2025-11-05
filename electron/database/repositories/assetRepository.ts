/**
 * 素材数据访问层
 * 单一职责：封装素材表的数据库操作
 */
import { getDatabase } from '../connection';
import type { Asset, CreateAssetInput } from '../models/asset';
import logger from '../../utils/logger';

export class AssetRepository {
  /**
   * 创建素材记录
   */
  create(input: CreateAssetInput): Asset {
    const db = getDatabase();
    
    const stmt = db.prepare(`
      INSERT INTO assets (
        id, game_id, version, name, type, file_path, size,
        width, height, duration, format, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    stmt.run(
      input.id,
      input.gameId,
      input.version,
      input.name,
      input.type,
      input.filePath,
      input.size,
      input.width || null,
      input.height || null,
      input.duration || null,
      input.format,
      Date.now()
    );
    
    logger.debug(`[AssetRepository] 创建素材: ${input.id}`);
    
    return this.findById(input.id)!;
  }
  
  /**
   * 根据ID查询素材
   */
  findById(assetId: number): Asset | null {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM assets WHERE id = ?');
    const row = stmt.get(assetId) as any;
    
    return row ? this.mapRowToAsset(row) : null;
  }
  
  /**
   * 查询游戏的所有素材
   */
  findByGameId(gameId: number, version?: number): Asset[] {
    const db = getDatabase();
    let sql = 'SELECT * FROM assets WHERE game_id = ?';
    const params: any[] = [gameId];
    
    if (version !== undefined) {
      sql += ' AND version = ?';
      params.push(version);
    }
    
    sql += ' ORDER BY created_at DESC';
    
    const stmt = db.prepare(sql);
    const rows = stmt.all(...params) as any[];
    
    return rows.map(row => this.mapRowToAsset(row));
  }
  
  /**
   * 删除素材
   */
  delete(assetId: number): boolean {
    const db = getDatabase();
    const stmt = db.prepare('DELETE FROM assets WHERE id = ?');
    const result = stmt.run(assetId);
    
    logger.debug(`[AssetRepository] 删除素材: ${assetId}`);
    
    return result.changes > 0;
  }
  
  /**
   * 删除游戏的所有素材
   */
  deleteByGameId(gameId: number, version?: number): number {
    const db = getDatabase();
    let sql = 'DELETE FROM assets WHERE game_id = ?';
    const params: any[] = [gameId];
    
    if (version !== undefined) {
      sql += ' AND version = ?';
      params.push(version);
    }
    
    const stmt = db.prepare(sql);
    const result = stmt.run(...params);
    
    logger.debug(`[AssetRepository] 删除游戏素材: ${gameId}, 删除数量: ${result.changes}`);
    
    return result.changes;
  }
  
  /**
   * 获取素材统计信息
   */
  getStats(gameId: number, version?: number): {
    totalSize: number;
    totalCount: number;
    assetsByType: Record<string, number>;
  } {
    const assets = this.findByGameId(gameId, version);
    
    const totalSize = assets.reduce((sum, asset) => sum + asset.size, 0);
    const totalCount = assets.length;
    
    const assetsByType: Record<string, number> = {
      image: 0,
      audio: 0,
      sprite: 0,
      other: 0,
    };
    
    assets.forEach(asset => {
      assetsByType[asset.type] = (assetsByType[asset.type] || 0) + 1;
    });
    
    return {
      totalSize,
      totalCount,
      assetsByType,
    };
  }
  
  /**
   * 映射数据库行到素材对象
   */
  private mapRowToAsset(row: any): Asset {
    return {
      id: row.id,
      gameId: row.game_id,
      version: row.version,
      name: row.name,
      type: row.type,
      filePath: row.file_path,
      size: row.size,
      width: row.width,
      height: row.height,
      duration: row.duration,
      format: row.format,
      createdAt: row.created_at,
    };
  }
}







