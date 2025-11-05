/**
 * 聊天状态管理
 * 单一职责：管理聊天消息和会话状态
 */
import { create } from 'zustand';
import { ChatMessage } from '@/types';
import { generateSnowflakeId } from '../../shared/utils/snowflake';

interface ChatStore {
  // 状态
  messages: ChatMessage[];
  isLoading: boolean;
  conversationId: string | null;
  
  // 操作
  addMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  updateMessage: (id: string, updates: Partial<ChatMessage>) => void;
  updateOrAddMessage: (messageId: string, message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  clearMessages: () => void;
  setLoading: (loading: boolean) => void;
  setConversationId: (id: string) => void;
  
  // 扩展点：消息历史管理
  getMessageById: (id: string) => ChatMessage | undefined;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  isLoading: false,
  conversationId: null,
  
  addMessage: (message) => {
    const newMessage: ChatMessage = {
      ...message,
      id: `msg_${generateSnowflakeId()}`, // 使用雪花算法生成唯一ID
      timestamp: Date.now(),
      status: message.status || 'success',
    };
    
    set((state) => ({
      messages: [...state.messages, newMessage],
    }));
  },
  
  updateMessage: (id, updates) => {
    set((state) => ({
      messages: state.messages.map((msg) =>
        msg.id === id ? { ...msg, ...updates } : msg
      ),
    }));
  },
  
  // 根据 messageId 更新或添加消息（用于SSE增量更新）
  updateOrAddMessage: (messageId, message) => {
    const existingMessage = get().messages.find((msg) => msg.id === messageId);
    
    if (existingMessage) {
      // 更新已有消息
      set((state) => ({
        messages: state.messages.map((msg) =>
          msg.id === messageId 
            ? { ...msg, ...message, timestamp: Date.now() } 
            : msg
        ),
      }));
    } else {
      // 添加新消息
      const newMessage: ChatMessage = {
        ...message,
        id: messageId,
        timestamp: Date.now(),
        status: message.status || 'success',
      };
      
      set((state) => ({
        messages: [...state.messages, newMessage],
      }));
    }
  },
  
  clearMessages: () => {
    set({ messages: [], conversationId: null });
  },
  
  setLoading: (loading) => {
    set({ isLoading: loading });
  },
  
  setConversationId: (id) => {
    set({ conversationId: id });
  },
  
  getMessageById: (id) => {
    return get().messages.find((msg) => msg.id === id);
  },
}));



