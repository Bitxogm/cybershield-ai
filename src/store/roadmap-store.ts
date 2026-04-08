import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface StreakData {
  count: number;
  lastDate: string;
}

interface CustomMachine {
  id: string;
  name: string;
  platform: string;
  difficulty: string;
  status: 'pending' | 'in-progress' | 'completed';
}

interface RoadmapState {
  completedChallenges: string[];
  labNotes: Record<string, string>;
  streak: StreakData;
  wishlist: CustomMachine[];
  quickNotes: string;
  theme: 'dark' | 'light';
  isInitialized: boolean;
  
  // Actions
  toggleChallenge: (id: string) => void;
  setLabNote: (id: string, note: string) => void;
  updateStreak: () => void;
  addToWishlist: (machine: Omit<CustomMachine, 'id'>) => void;
  updateWishlistStatus: (id: string, status: CustomMachine['status']) => void;
  setQuickNotes: (content: string) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  initialize: () => void;
}

export const useRoadmapStore = create<RoadmapState>()(
  persist(
    (set, get) => ({
      completedChallenges: [],
      labNotes: {},
      streak: { count: 0, lastDate: '' },
      wishlist: [],
      quickNotes: '',
      theme: 'dark',
      isInitialized: false,

      toggleChallenge: (id) => {
        const { completedChallenges } = get();
        const newChallenges = completedChallenges.includes(id)
          ? completedChallenges.filter((c) => c !== id)
          : [...completedChallenges, id];
        set({ completedChallenges: newChallenges });
      },

      setLabNote: (id, note) => {
        set((state) => ({
          labNotes: { ...state.labNotes, [id]: note },
        }));
      },

      updateStreak: () => {
        const today = new Date().toISOString().split('T')[0];
        const { streak } = get();

        if (streak.lastDate === today) return;

        const lastDate = new Date(streak.lastDate);
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        if (streak.lastDate === yesterdayStr) {
          set({ streak: { count: streak.count + 1, lastDate: today } });
        } else {
          set({ streak: { count: 1, lastDate: today } });
        }
      },

      addToWishlist: (machine) => {
        const id = Math.random().toString(36).substring(7);
        set((state) => ({
          wishlist: [...state.wishlist, { ...machine, id }],
        }));
      },

      updateWishlistStatus: (id, status) => {
        set((state) => ({
          wishlist: state.wishlist.map((m) =>
            m.id === id ? { ...m, status } : m
          ),
        }));
      },

      setQuickNotes: (quickNotes) => set({ quickNotes }),

      setTheme: (theme) => {
        set({ theme });
        if (theme === 'light') {
          document.documentElement.classList.remove('dark');
        } else {
          document.documentElement.classList.add('dark');
        }
      },

      initialize: () => {
        const { theme, updateStreak } = get();
        if (theme === 'light') {
          document.documentElement.classList.remove('dark');
        } else {
          document.documentElement.classList.add('dark');
        }
        updateStreak();
        set({ isInitialized: true });
      },
    }),
    {
      name: 'cybershield-roadmap-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
