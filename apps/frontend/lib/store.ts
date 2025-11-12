import { create } from 'zustand';

export type FutureType = 'positive' | 'negative';

export interface RoutineItem {
  id: string;
  title: string;
  completed: boolean;
}

export interface FutureVideo {
  type: FutureType;
  videoUrl: string;
  score: number;
  nextEvent: string;
  generatedAt: string;
}

export interface CalendarEvent {
  id: string;
  summary: string;
  start: string;
  importance: 'high' | 'medium' | 'low';
}

interface FutureState {
  // 動画関連
  positiveVideo: FutureVideo;
  negativeVideo: FutureVideo;
  isRegenerating: boolean;

  // ルーティン関連
  routines: RoutineItem[];
  streak: number;
  improvementRate: number;

  // Google連携関連
  calendarEvents: CalendarEvent[];
  isGoogleConnected: boolean;

  // アクション
  toggleRoutine: (id: string) => void;
  submitRoutines: () => void;
  updateVideo: (type: FutureType, videoUrl: string) => void;
}

export const useFutureStore = create<FutureState>((set) => ({
  // 初期状態
  positiveVideo: {
    type: 'positive',
    videoUrl: '/videos/positive-default.mp4',
    score: 75,
    nextEvent: 'English Presentation',
    generatedAt: new Date().toISOString(),
  },
  negativeVideo: {
    type: 'negative',
    videoUrl: '/videos/negative-default.mp4',
    score: 25,
    nextEvent: 'English Presentation',
    generatedAt: new Date().toISOString(),
  },
  isRegenerating: false,

  routines: [
    { id: '1', title: 'Workout 30min', completed: false },
    { id: '2', title: 'Protein Shake', completed: false },
    { id: '3', title: 'English Reading 15min', completed: false },
    { id: '4', title: 'Sleep 8 hours', completed: false },
  ],
  streak: 7,
  improvementRate: 68,

  calendarEvents: [
    {
      id: 'evt_001',
      summary: 'English Presentation',
      start: '2025-12-12T14:00:00+09:00',
      importance: 'high',
    },
    {
      id: 'evt_002',
      summary: 'Health Checkup',
      start: '2025-12-08T09:00:00+09:00',
      importance: 'medium',
    },
    {
      id: 'evt_003',
      summary: 'Marathon Event',
      start: '2025-12-20T08:00:00+09:00',
      importance: 'high',
    },
  ],
  isGoogleConnected: true,

  // アクション実装
  toggleRoutine: (id: string) => {
    set((state) => ({
      routines: state.routines.map((r) =>
        r.id === id ? { ...r, completed: !r.completed } : r
      ),
    }));
  },

  submitRoutines: () => {
    set({ isRegenerating: true });

    // 5秒後に動画を差し替え（Phase 0ではモック）
    setTimeout(() => {
      set((state) => ({
        positiveVideo: {
          ...state.positiveVideo,
          videoUrl: '/videos/positive-updated.mp4',
          score: 82,
          generatedAt: new Date().toISOString(),
        },
        negativeVideo: {
          ...state.negativeVideo,
          videoUrl: '/videos/negative-updated.mp4',
          score: 18,
          generatedAt: new Date().toISOString(),
        },
        isRegenerating: false,
        streak: state.streak + 1,
        improvementRate: 72,
        routines: state.routines.map((r) => ({ ...r, completed: false })),
      }));
    }, 5000);
  },

  updateVideo: (type: FutureType, videoUrl: string) => {
    set((state) => ({
      [type === 'positive' ? 'positiveVideo' : 'negativeVideo']: {
        ...state[type === 'positive' ? 'positiveVideo' : 'negativeVideo'],
        videoUrl,
        generatedAt: new Date().toISOString(),
      },
    }));
  },
}));
