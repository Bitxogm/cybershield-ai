import { create } from 'zustand';
import { CyberMode, ChatMessage } from '@/types/chat';

interface ChatState {
  messages: ChatMessage[];
  currentMode: CyberMode;
  isStreaming: boolean;
  error: string | null;
  terminalHistory: string[];
  lastCommand: string | null;
  setMode: (mode: CyberMode) => void;
  addUserMessage: (content: string) => void;
  addAssistantChunk: (chunk: string) => void;
  finalizeAssistantMessage: () => void;
  setStreaming: (isStreaming: boolean) => void;
  setError: (error: string | null) => void;
  setTerminalHistory: (history: string[]) => void;
  clearChat: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  currentMode: 'pentesting-web',
  isStreaming: false,
  error: null,
  terminalHistory: [],
  lastCommand: null,

  setMode: (mode) => set({ currentMode: mode, messages: [] }),

  addUserMessage: (content) => {
    const newMessage: ChatMessage = { role: 'user', content, timestamp: Date.now() };
    set((state) => ({
      messages: [...state.messages, newMessage],
      error: null,
    }));
  },

  addAssistantChunk: (chunk) => {
    const { messages } = get();
    const lastMessage = messages[messages.length - 1];

    if (lastMessage && lastMessage.role === 'assistant') {
      const updatedMessages = [...messages];
      updatedMessages[updatedMessages.length - 1] = {
        ...lastMessage,
        content: lastMessage.content + chunk,
      };
      set({ messages: updatedMessages });
    } else {
      set((state) => ({
        messages: [...state.messages, { role: 'assistant', content: chunk, timestamp: Date.now() }],
      }));
    }
  },

  finalizeAssistantMessage: () => {
    set({ isStreaming: false });
  },

  setStreaming: (isStreaming) => set({ isStreaming }),

  setError: (error) => set({ error, isStreaming: false }),

  setTerminalHistory: (history) => {
    const lastCommand = history.length > 0 ? history[history.length - 1] : null;
    set({ terminalHistory: history, lastCommand });
  },

  clearChat: () => set({ messages: [], error: null, isStreaming: false, terminalHistory: [], lastCommand: null }),
}));

