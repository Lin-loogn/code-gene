/**
 * 素材数据模型
 * 单一职责：定义素材实体的数据结构
 */

export interface Asset {
  id: number;
  gameId: number;
  version: number;
  name: string;
  type: 'image' | 'audio' | 'sprite' | 'other';
  filePath: string;
  size: number;
  width?: number;
  height?: number;
  duration?: number;
  format: string;
  createdAt: number;
}

export interface CreateAssetInput {
  id: number;
  gameId: number;
  version: number;
  name: string;
  type: 'image' | 'audio' | 'sprite' | 'other';
  filePath: string;
  size: number;
  width?: number;
  height?: number;
  duration?: number;
  format: string;
}







