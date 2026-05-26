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
    const { customStations, stationViewMode, setStationViewMode } = useSettingsStore();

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
                <>
                    <div className="discover-toolbar">
                        <div className="result-count">
                            {t('resultCount', { count: favoriteItems.length })}
                        </div>
                        <div className="view-toggle" role="group" aria-label={t('viewMode')}>
                            <button
                                className={stationViewMode === 'grid' ? 'active' : ''}
                                onClick={() => setStationViewMode('grid')}
                                aria-label={t('gridView')}
                                title={t('gridView')}
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                                </svg>
                            </button>
                            <button
                                className={stationViewMode === 'list' ? 'active' : ''}
                                onClick={() => setStationViewMode('list')}
                                aria-label={t('listView')}
                                title={t('listView')}
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M8 6h13" />
                                    <path d="M8 12h13" />
                                    <path d="M8 18h13" />
                                    <circle cx="4" cy="6" r="1" fill="currentColor" stroke="none" />
                                    <circle cx="4" cy="12" r="1" fill="currentColor" stroke="none" />
                                    <circle cx="4" cy="18" r="1" fill="currentColor" stroke="none" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className={stationViewMode === 'grid' ? 'station-grid' : 'station-list'}>
                        {favoriteItems.map((item) => (
                            <StationCard key={item.id} item={item} variant={stationViewMode} />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
