import { useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import TabBar from './components/TabBar';
import MiniPlayer from './components/MiniPlayer';
import FullPlayer from './components/FullPlayer';
import DiscoverPage from './pages/DiscoverPage';
import MyStationPage from './pages/MyStationPage';
import RadioMapPage from './pages/RadioMapPage';
import SleepPage from './pages/SleepPage';
import SettingsPage from './pages/SettingsPage';
import { useSettingsStore } from './store/useSettingsStore';
import { useAudioPlayer } from './hooks/useAudioPlayer';

export default function App() {
    const { theme } = useSettingsStore();

    // Apply theme to document
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#f5f5f7');
        }
    }, [theme]);

    // Initialize audio player
    useAudioPlayer();

    return (
        <HashRouter>
            <div className="app-layout">
                <Routes>
                    <Route path="/" element={<MyStationPage />} />
                    <Route path="/discover" element={<DiscoverPage />} />
                    <Route path="/map" element={<RadioMapPage />} />
                    <Route path="/sleep" element={<SleepPage />} />
                    <Route path="/settings" element={<SettingsPage />} />
                </Routes>
                <MiniPlayer />
                <FullPlayer />
                <TabBar />
            </div>
        </HashRouter>
    );
}
