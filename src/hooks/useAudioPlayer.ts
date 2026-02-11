import { useEffect, useRef, useCallback } from 'react';
import Hls from 'hls.js';
import { usePlayerStore } from '../store/usePlayerStore';

export function useAudioPlayer() {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const hlsRef = useRef<Hls | null>(null);
    const { currentItem, isPlaying, volume, setPlaying } = usePlayerStore();

    // Initialize audio element
    useEffect(() => {
        if (!audioRef.current) {
            audioRef.current = new Audio();
            audioRef.current.preload = 'none';
        }
        return () => {
            if (hlsRef.current) {
                hlsRef.current.destroy();
                hlsRef.current = null;
            }
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.src = '';
            }
        };
    }, []);

    // Handle source changes
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !currentItem) return;

        const url = currentItem.streamUrl;
        if (!url) return;

        // Clean previous HLS
        if (hlsRef.current) {
            hlsRef.current.destroy();
            hlsRef.current = null;
        }

        const isHls = url.includes('.m3u8');

        if (isHls && Hls.isSupported()) {
            const hls = new Hls({
                enableWorker: true,
                lowLatencyMode: false,
                xhrSetup: (xhr) => {
                    xhr.withCredentials = false;
                },
            });
            hls.loadSource(url);
            hls.attachMedia(audio);
            hls.on(Hls.Events.MANIFEST_PARSED, () => {
                audio.play().catch(() => setPlaying(false));
            });
            hls.on(Hls.Events.ERROR, (_event, data) => {
                if (data.fatal) {
                    switch (data.type) {
                        case Hls.ErrorTypes.NETWORK_ERROR:
                            console.warn('HLS network error, retrying...');
                            hls.startLoad();
                            break;
                        case Hls.ErrorTypes.MEDIA_ERROR:
                            console.warn('HLS media error, recovering...');
                            hls.recoverMediaError();
                            break;
                        default:
                            console.error('HLS fatal error:', data);
                            setPlaying(false);
                            break;
                    }
                }
            });
            hlsRef.current = hls;
        } else if (isHls && audio.canPlayType('application/vnd.apple.mpegurl')) {
            // Native HLS (Safari)
            audio.src = url;
            audio.play().catch(() => setPlaying(false));
        } else {
            // MP3 / direct stream
            audio.src = url;
            audio.play().catch((err) => {
                console.warn('Playback failed:', err);
                setPlaying(false);
            });
        }
    }, [currentItem, setPlaying]);

    // Handle play/pause
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !currentItem) return;

        if (isPlaying) {
            audio.play().catch(() => setPlaying(false));
        } else {
            audio.pause();
        }
    }, [isPlaying, currentItem, setPlaying]);

    // Handle volume
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
        }
    }, [volume]);

    const stopPlayback = useCallback(() => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.src = '';
        }
        if (hlsRef.current) {
            hlsRef.current.destroy();
            hlsRef.current = null;
        }
    }, []);

    return { audioRef, stopPlayback };
}
