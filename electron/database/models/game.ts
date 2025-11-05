/**
 * 游戏数据模型
 * 单一职责：定义游戏实体的数据结构
 */

export interface Game {
  id: number;
  userId: number;
  title: string;
  description?: string;
  gameType?: string;
  gameStyle?: string;
  orientation: 'horizontal' | 'vertical';
  currentVersion: number;
  thumbnail?: string;
  filePath: string;
  isTemplate: boolean;
  playCount: number;
  createdAt: number;
  updatedAt: number;
}

export interface GameVersion {
  id: number;
  gameId: number;
  version: number;
  filePath: string;
  thumbnail?: string;
  changelog?: string;
  createdAt: number;
}

export interface CreateGameInput {
  id: number;
  userId: number;
  title: string;
  description?: string;
  gameType?: string;
  gameStyle?: string;
  orientation: 'horizontal' | 'vertical';
  thumbnail?: string;
  filePath: string;
  isTemplate?: boolean;
}

export interface UpdateGameInput {
  title?: string;
  description?: string;
  gameType?: string;
  gameStyle?: string;
  thumbnail?: string;
  currentVersion?: number;
  playCount?: number;
}







