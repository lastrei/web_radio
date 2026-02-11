import { usePlayerStore } from '../store/usePlayerStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { getItemName, getItemDesc, getItemCover } from './StationCard';

export default function MiniPlayer() {
    const { currentItem, isPlaying, togglePlay, setShowFullPlayer } = usePlayerStore();
    const { language } = useSettingsStore();

    if (!currentItem) return null;

    const coverGradient = getItemCover(currentItem);

    return (
        <div className="mini-player" onClick={() => setShowFullPlayer(true)}>
            <div className="mini-cover">
                <div
                    className={`vinyl-small ${isPlaying ? 'spinning' : ''}`}
                    style={{ background: coverGradient }}
                >
                    <div className="vinyl-hole" />
                </div>
            </div>
            <div className="mini-info">
                <div className="mini-name">{getItemName(currentItem, language)}</div>
                <div className="mini-desc">{getItemDesc(currentItem, language)}</div>
            </div>
            <button
                className="mini-btn"
                onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                }}
            >
                {isPlaying ? (
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <rect x="6" y="4" width="4" height="16" rx="1" />
                        <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                )}
            </button>
        </div>
    );
}
