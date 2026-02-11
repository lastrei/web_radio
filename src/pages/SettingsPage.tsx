import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';
import { useSettingsStore } from '../store/useSettingsStore';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { Station } from '../data/stations';

export default function SettingsPage() {
    const { t } = useTranslation();
    const {
        theme,
        language,
        customStations,
        toggleTheme,
        setLanguage,
        addCustomStation,
        removeCustomStation,
    } = useSettingsStore();

    const [showAddStation, setShowAddStation] = useState(false);
    const [stationForm, setStationForm] = useState({ name: '', url: '' });

    const handleToggleLanguage = () => {
        const newLang = language === 'zh' ? 'en' : 'zh';
        setLanguage(newLang);
        i18n.changeLanguage(newLang);
    };

    const handleAddStation = () => {
        if (!stationForm.name.trim() || !stationForm.url.trim()) return;
        const station: Station = {
            id: `custom-station-${Date.now()}`,
            name: { zh: stationForm.name, en: stationForm.name },
            description: { zh: '自定义电台', en: 'Custom Station' },
            streamUrl: stationForm.url,
            cover: '',
            category: 'music',
            country: 'INT',
            type: 'radio',
            isCustom: true,
        };
        addCustomStation(station);
        setStationForm({ name: '', url: '' });
        setShowAddStation(false);
    };

    const handleClearData = () => {
        if (window.confirm(t('clearDataConfirm'))) {
            useFavoritesStore.setState({ favoriteIds: [] });
            useSettingsStore.setState({ customStations: [] });
        }
    };

    return (
        <div className="page-content">
            <h1 className="page-title">{t('settings')}</h1>

            {/* Add Content */}
            <div className="settings-group">
                <div className="settings-group-title">{t('addStation')}</div>
                <div
                    className="settings-item"
                    onClick={() => setShowAddStation(true)}
                    style={{ borderRadius: 'var(--radius-md)' }}
                >
                    <div className="settings-icon">📻</div>
                    <div className="settings-label">{t('addStation')}</div>
                    <svg className="settings-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </div>
            </div>

            {/* Custom Stations List */}
            {customStations.length > 0 && (
                <div className="settings-group">
                    <div className="settings-group-title">{t('customStations')}</div>
                    {customStations.map((station) => (
                        <div key={station.id} className="settings-item">
                            <div className="settings-icon">📻</div>
                            <div className="settings-label">{station.name[language] || station.name.en}</div>
                            <button
                                className="btn btn-danger"
                                style={{ flex: 'none', height: 28, fontSize: 12, padding: '0 10px', borderRadius: 6 }}
                                onClick={() => removeCustomStation(station.id)}
                            >
                                {t('delete')}
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Appearance */}
            <div className="settings-group">
                <div className="settings-group-title">{t('appearance')}</div>
                <div className="settings-item" onClick={toggleTheme}>
                    <div className="settings-icon">{theme === 'dark' ? '🌙' : '☀️'}</div>
                    <div className="settings-label">
                        {theme === 'dark' ? t('darkMode') : t('lightMode')}
                    </div>
                    <div
                        className={`toggle-switch ${theme === 'dark' ? 'active' : ''}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleTheme();
                        }}
                    >
                        <div className="toggle-knob" />
                    </div>
                </div>
            </div>

            {/* Language */}
            <div className="settings-group">
                <div className="settings-group-title">{t('language')}</div>
                <div className="settings-item" onClick={handleToggleLanguage}>
                    <div className="settings-icon">🌐</div>
                    <div className="settings-label">{t('language')}</div>
                    <div className="settings-value">{language === 'zh' ? '中文' : 'English'}</div>
                    <svg className="settings-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </div>
            </div>

            {/* About */}
            <div className="settings-group">
                <div className="settings-group-title">{t('about')}</div>
                <div className="settings-item" style={{ borderRadius: 'var(--radius-md) var(--radius-md) 4px 4px' }}>
                    <div className="settings-icon">📱</div>
                    <div className="settings-label">{t('aboutText')}</div>
                </div>
                <div className="settings-item" style={{ borderRadius: '4px 4px 4px 4px' }}>
                    <div className="settings-icon">🏷️</div>
                    <div className="settings-label">{t('version')}</div>
                    <div className="settings-value">1.0.0</div>
                </div>
                <div
                    className="settings-item"
                    onClick={handleClearData}
                    style={{ borderRadius: '4px 4px var(--radius-md) var(--radius-md)' }}
                >
                    <div className="settings-icon">🗑️</div>
                    <div className="settings-label" style={{ color: '#ff3b30' }}>
                        {t('clearData')}
                    </div>
                </div>
            </div>

            {/* Add Station Modal */}
            {showAddStation && (
                <div className="modal-overlay" onClick={() => setShowAddStation(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-title">{t('addStation')}</div>
                        <div className="form-group">
                            <label className="form-label">{t('stationName')}</label>
                            <input
                                className="form-input"
                                type="text"
                                value={stationForm.name}
                                onChange={(e) => setStationForm({ ...stationForm, name: e.target.value })}
                                placeholder="My Radio Station"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">{t('streamUrl')}</label>
                            <input
                                className="form-input"
                                type="url"
                                value={stationForm.url}
                                onChange={(e) => setStationForm({ ...stationForm, url: e.target.value })}
                                placeholder="https://example.com/stream.m3u8"
                            />
                        </div>
                        <div className="btn-row">
                            <button className="btn btn-secondary" onClick={() => setShowAddStation(false)}>
                                {t('cancel')}
                            </button>
                            <button className="btn btn-primary" onClick={handleAddStation}>
                                {t('add')}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
