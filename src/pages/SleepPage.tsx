import { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { usePlayerStore } from '../store/usePlayerStore';
import { useSettingsStore } from '../store/useSettingsStore';

// Import local ambient sound files
import rainSound from '../audio/雨声.mp3';
import oceanSound from '../audio/海浪.mp3';
import fireplaceSound from '../audio/壁炉.mp3';
import birdsSound from '../audio/鸟鸣.mp3';
import windSound from '../audio/风声.mp3';
import cafeSound from '../audio/咖啡馆.mp3';

interface AmbientConfig {
    id: string;
    nameKey: string;
    icon: string;
    src: string;
}

const ambientConfigs: AmbientConfig[] = [
    { id: 'rain', nameKey: 'rain', icon: '🌧️', src: rainSound },
    { id: 'ocean', nameKey: 'ocean', icon: '🌊', src: oceanSound },
    { id: 'fireplace', nameKey: 'fireplace', icon: '🔥', src: fireplaceSound },
    { id: 'birds', nameKey: 'birds', icon: '🐦', src: birdsSound },
    { id: 'wind', nameKey: 'wind', icon: '💨', src: windSound },
    { id: 'cafe', nameKey: 'cafe', icon: '☕', src: cafeSound },
];

const timerOptions = [15, 30, 45, 60, 90, 120];

export default function SleepPage() {
    const { t } = useTranslation();
    const { sleepTimer, sleepTimerEnd, setSleepTimer } = useSettingsStore();
    const { setPlaying } = usePlayerStore();
    const [volumes, setVolumes] = useState<Record<string, number>>(() => {
        const v: Record<string, number> = {};
        ambientConfigs.forEach((a) => (v[a.id] = 0));
        return v;
    });
    const [remainingSeconds, setRemainingSeconds] = useState(0);
    const audioRefs = useRef<Record<string, HTMLAudioElement>>({});

    // Timer countdown
    useEffect(() => {
        if (!sleepTimerEnd) {
            setRemainingSeconds(0);
            return;
        }

        const tick = () => {
            const diff = Math.max(0, Math.floor((sleepTimerEnd - Date.now()) / 1000));
            setRemainingSeconds(diff);
            if (diff <= 0) {
                setPlaying(false);
                setSleepTimer(null);
                // Stop all ambient sounds
                Object.values(audioRefs.current).forEach((a) => {
                    a.pause();
                    a.currentTime = 0;
                });
                setVolumes((prev) => {
                    const v: Record<string, number> = {};
                    Object.keys(prev).forEach((k) => (v[k] = 0));
                    return v;
                });
            }
        };

        tick();
        const interval = setInterval(tick, 1000);
        return () => clearInterval(interval);
    }, [sleepTimerEnd, setPlaying, setSleepTimer]);

    // Handle volume change for an ambient sound
    const handleAmbientVolume = useCallback((id: string, vol: number) => {
        setVolumes((prev) => ({ ...prev, [id]: vol }));

        const config = ambientConfigs.find((a) => a.id === id);
        if (!config) return;

        // Create audio element if not exists
        if (!audioRefs.current[id]) {
            const audio = new Audio(config.src);
            audio.loop = true;
            audio.preload = 'auto';
            audioRefs.current[id] = audio;
        }

        const audio = audioRefs.current[id];
        audio.volume = vol;

        if (vol > 0 && audio.paused) {
            audio.play().catch(() => { });
        } else if (vol === 0 && !audio.paused) {
            audio.pause();
            audio.currentTime = 0;
        }
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            Object.values(audioRefs.current).forEach((a) => {
                a.pause();
                a.src = '';
            });
        };
    }, []);

    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        if (h > 0)
            return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    return (
        <div className="page-content has-mini-player">
            <h1 className="page-title">{t('sleep')}</h1>

            {/* Breathing Circle */}
            <div className="breathe-circle" />

            {/* Timer Display */}
            {sleepTimerEnd && remainingSeconds > 0 && (
                <div className="timer-display fade-in">
                    <div className="timer-countdown">{formatTime(remainingSeconds)}</div>
                    <div className="timer-label">{t('remainingTime')}</div>
                </div>
            )}

            {/* Sleep Timer Section */}
            <div className="sleep-section">
                <div className="sleep-section-title">⏰ {t('sleepTimer')}</div>
                <div className="timer-grid">
                    {timerOptions.map((min) => (
                        <button
                            key={min}
                            className={`timer-btn ${sleepTimer === min ? 'active' : ''}`}
                            onClick={() => setSleepTimer(sleepTimer === min ? null : min)}
                        >
                            {min} {t('minutesShort')}
                        </button>
                    ))}
                </div>
            </div>

            {/* Ambient Sounds */}
            <div className="sleep-section">
                <div className="sleep-section-title">🎵 {t('ambientSounds')}</div>
                {ambientConfigs.map((ambient) => (
                    <div key={ambient.id} className="ambient-card">
                        <div className="ambient-icon">{ambient.icon}</div>
                        <div className="ambient-info">
                            <div className="ambient-name">{t(ambient.nameKey)}</div>
                            <input
                                type="range"
                                className="ambient-slider"
                                min="0"
                                max="1"
                                step="0.01"
                                value={volumes[ambient.id] || 0}
                                onChange={(e) =>
                                    handleAmbientVolume(ambient.id, parseFloat(e.target.value))
                                }
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
