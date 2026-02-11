import { useTranslation } from 'react-i18next';
import { usePlayerStore, PlayableItem } from '../store/usePlayerStore';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { getStationCover } from '../data/stations';

function getItemName(item: PlayableItem, lang: string): string {
    return item.name[lang] || item.name['en'] || item.name['zh'] || '';
}

function getItemDesc(item: PlayableItem, lang: string): string {
    return item.description[lang] || item.description['en'] || item.description['zh'] || '';
}

function getItemCover(item: PlayableItem): string {
    return getStationCover(item);
}

interface StationCardProps {
    item: PlayableItem;
    showFav?: boolean;
}

export default function StationCard({ item, showFav = true }: StationCardProps) {
    const { t } = useTranslation();
    const { language } = useSettingsStore();
    const { currentItem, isPlaying, setCurrentItem } = usePlayerStore();
    const { isFavorite, toggleFavorite } = useFavoritesStore();

    const isCurrentPlaying = currentItem?.id === item.id && isPlaying;
    const coverGradient = getItemCover(item);

    const handlePlay = () => {
        setCurrentItem(item);
    };

    const handleFav = (e: React.MouseEvent) => {
        e.stopPropagation();
        toggleFavorite(item.id);
    };

    return (
        <div className="station-card fade-in" onClick={handlePlay}>
            <div className="card-bg" style={{ background: coverGradient }} />
            <div className="card-overlay" />

            {isCurrentPlaying && (
                <div className="playing-indicator">
                    <div className="bar" />
                    <div className="bar" />
                    <div className="bar" />
                </div>
            )}

            {showFav && (
                <button
                    className={`card-fav ${isFavorite(item.id) ? 'favorited' : ''}`}
                    onClick={handleFav}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                </button>
            )}

            <div className="card-content">
                <div className="card-name">{getItemName(item, language)}</div>
                <div className="card-desc">{getItemDesc(item, language)}</div>
            </div>
        </div>
    );
}

export { getItemName, getItemDesc, getItemCover };
