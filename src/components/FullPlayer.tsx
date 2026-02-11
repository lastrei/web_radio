import { useState, useEffect } from 'react';
import { usePlayerStore } from '../store/usePlayerStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { getItemName, getItemDesc, getItemCover } from './StationCard';

export default function FullPlayer() {
    const { currentItem, isPlaying, showFullPlayer, togglePlay, setShowFullPlayer, volume, setVolume, stop } =
        usePlayerStore();
    const { language } = useSettingsStore();
    const [animState, setAnimState] = useState<'entering' | 'visible' | 'exiting'>('entering');

    useEffect(() => {
        if (showFullPlayer) {
            setAnimState('entering');
            requestAnimationFrame(() => {
                requestAnimationFrame(() => setAnimState('visible'));
            });
        }
    }, [showFullPlayer]);

    if (!showFullPlayer || !currentItem) return null;

    const coverGradient = getItemCover(currentItem);

    const handleClose = () => {
        setAnimState('exiting');
        setTimeout(() => setShowFullPlayer(false), 500);
    };

    const handleStop = () => {
        stop();
        setAnimState('exiting');
        setTimeout(() => setShowFullPlayer(false), 500);
    };

    return (
        <div className={`full-player-overlay ${animState}`}>
            <div className="full-player-bg" style={{ background: coverGradient }} />
            <div className="full-player-glass" />

            <button className="full-player-close" onClick={handleClose}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </button>

            <div className="full-player-content">
                <div className="vinyl-container">
                    <div className={`vinyl-record ${isPlaying ? 'spinning' : ''}`} style={{ background: coverGradient }}>
                        <div className="vinyl-grooves" />
                        <div className="vinyl-label" style={{ background: coverGradient }}>
                            <div className="vinyl-center" />
                        </div>
                    </div>
                    <div className="vinyl-glow" style={{ background: coverGradient }} />
                </div>

                <div className="full-player-info">
                    <div className="full-player-name">{getItemName(currentItem, language)}</div>
                    <div className="full-player-desc">{getItemDesc(currentItem, language)}</div>
                </div>

                <div className="full-player-controls">
                    <button className="ctrl-btn" onClick={handleStop}>
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <rect x="6" y="6" width="12" height="12" rx="2" />
                        </svg>
                    </button>
                    <button className="ctrl-btn ctrl-btn-main" onClick={togglePlay}>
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
                    <button className="ctrl-btn" style={{ visibility: 'hidden' }}>
                        <svg viewBox="0 0 24 24" />
                    </button>
                </div>

                <div className="volume-slider">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    </svg>
                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={volume}
                        onChange={(e) => setVolume(parseFloat(e.target.value))}
                    />
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                    </svg>
                </div>
            </div>
        </div>
    );
}
