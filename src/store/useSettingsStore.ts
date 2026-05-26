import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Station } from '../data/stations';

interface SettingsState {
    theme: 'dark' | 'light';
    language: 'zh' | 'en';
    stationViewMode: 'grid' | 'list';
    customStations: Station[];
    sleepTimer: number | null;
    sleepTimerEnd: number | null;
    toggleTheme: () => void;
    setLanguage: (lang: 'zh' | 'en') => void;
    setStationViewMode: (mode: 'grid' | 'list') => void;
    addCustomStation: (station: Station) => void;
    removeCustomStation: (id: string) => void;
    setSleepTimer: (minutes: number | null) => void;
}

export const useSettingsStore = create<SettingsState>()(
    persist(
        (set) => ({
            theme: 'dark',
            language: 'zh',
            stationViewMode: 'grid',
            customStations: [],
            sleepTimer: null,
            sleepTimerEnd: null,
            toggleTheme: () =>
                set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
            setLanguage: (lang) => set({ language: lang }),
            setStationViewMode: (mode) => set({ stationViewMode: mode }),
            addCustomStation: (station) =>
                set((s) => ({ customStations: [...s.customStations, station] })),
            removeCustomStation: (id) =>
                set((s) => ({ customStations: s.customStations.filter((st) => st.id !== id) })),
            setSleepTimer: (minutes) =>
                set({
                    sleepTimer: minutes,
                    sleepTimerEnd: minutes ? Date.now() + minutes * 60 * 1000 : null,
                }),
        }),
        {
            name: 'airwave-settings',
            partialize: (state) => ({
                theme: state.theme,
                language: state.language,
                stationViewMode: state.stationViewMode,
                customStations: state.customStations,
            }),
        }
    )
);
