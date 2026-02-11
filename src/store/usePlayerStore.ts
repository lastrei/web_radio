import { create } from 'zustand';
import { Station } from '../data/stations';

export type PlayableItem = Station;

interface PlayerState {
    currentItem: PlayableItem | null;
    isPlaying: boolean;
    showFullPlayer: boolean;
    volume: number;
    setCurrentItem: (item: PlayableItem) => void;
    togglePlay: () => void;
    setPlaying: (p: boolean) => void;
    setShowFullPlayer: (show: boolean) => void;
    setVolume: (v: number) => void;
    stop: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
    currentItem: null,
    isPlaying: false,
    showFullPlayer: false,
    volume: 1,
    setCurrentItem: (item) => set({ currentItem: item, isPlaying: true, showFullPlayer: true }),
    togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
    setPlaying: (p) => set({ isPlaying: p }),
    setShowFullPlayer: (show) => set({ showFullPlayer: show }),
    setVolume: (v) => set({ volume: v }),
    stop: () => set({ currentItem: null, isPlaying: false, showFullPlayer: false }),
}));
