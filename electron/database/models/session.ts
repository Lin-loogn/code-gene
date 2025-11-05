/**
 * 会话数据模型
 * 单一职责：定义会话实体的数据结构
 */

export interface Session {
  id: number;
  userId: number;
  gameId?: number;
  title?: string;
  messageCount: number;
  createdAt: number;
  updatedAt: number;
}

export interface Message {
  id: string;
  sessionId: number;
  role: 'user' | 'assistant' | 'system';
  content: string;
  eventType?: string;
  progress: number;
  createdAt: number;
}

export interface CreateSessionInput {
  id: number;
  userId: number;
  gameId?: number;
  title?: string;
}

export interface CreateMessageInput {
  id: string;
  sessionId: number;
  role: 'user' | 'assistant' | 'system';
  content: string;
  eventType?: string;
  progress?: number;
}







