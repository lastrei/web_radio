import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FavoritesState {
    favoriteIds: string[];
    addFavorite: (id: string) => void;
    removeFavorite: (id: string) => void;
    toggleFavorite: (id: string) => void;
    isFavorite: (id: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
    persist(
        (set, get) => ({
            favoriteIds: [],
            addFavorite: (id) =>
                set((s) => ({
                    favoriteIds: s.favoriteIds.includes(id) ? s.favoriteIds : [...s.favoriteIds, id],
                })),
            removeFavorite: (id) =>
                set((s) => ({
                    favoriteIds: s.favoriteIds.filter((fid) => fid !== id),
                })),
            toggleFavorite: (id) => {
                const s = get();
                if (s.favoriteIds.includes(id)) {
                    s.removeFavorite(id);
                } else {
                    s.addFavorite(id);
                }
            },
            isFavorite: (id) => get().favoriteIds.includes(id),
        }),
        { name: 'airwave-favorites' }
    )
);
