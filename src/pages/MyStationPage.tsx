import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { defaultStations } from '../data/stations';
import { useSettingsStore } from '../store/useSettingsStore';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { PlayableItem } from '../store/usePlayerStore';
import StationCard from '../components/StationCard';

export default function MyStationPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { favoriteIds } = useFavoritesStore();
    const { customStations } = useSettingsStore();

    const favoriteItems: PlayableItem[] = useMemo(() => {
        const allItems: PlayableItem[] = [...defaultStations, ...customStations];
        return favoriteIds
            .map((id) => allItems.find((item) => item.id === id))
            .filter(Boolean) as PlayableItem[];
    }, [favoriteIds, customStations]);

    return (
        <div className="page-content has-mini-player">
            <h1 className="page-title">{t('myStation')}</h1>

            {favoriteItems.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-icon">📻</div>
                    <div className="empty-title">{t('noFavorites')}</div>
                    <div className="empty-hint">{t('noFavoritesHint')}</div>
                    <button className="empty-btn" onClick={() => navigate('/discover')}>
                        {t('goDiscover')}
                    </button>
                </div>
            ) : (
                <div className="station-grid">
                    {favoriteItems.map((item) => (
                        <StationCard key={item.id} item={item} />
                    ))}
                </div>
            )}
        </div>
    );
}
