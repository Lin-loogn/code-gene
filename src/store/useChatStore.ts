/**
 * 聊天状态管理
 * 单一职责：管理聊天消息和会话状态
 */
import { create } from 'zustand';
import { ChatMessage } from '@/types';

interface ChatStore {
  // 状态
  messages: ChatMessage[];
  isLoading: boolean;
  conversationId: string | null;
  
  // 操作
  addMessage: (message: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  updateMessage: (id: string, updates: Partial<ChatMessage>) => void;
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
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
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



