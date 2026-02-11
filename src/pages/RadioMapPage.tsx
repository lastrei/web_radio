import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { defaultStations, Station, countries, getStationCover } from '../data/stations';
import { useSettingsStore } from '../store/useSettingsStore';
import { usePlayerStore } from '../store/usePlayerStore';
import { useFavoritesStore } from '../store/useFavoritesStore';

const countryFlags: Record<string, string> = {
    CN: '🇨🇳',
    GB: '🇬🇧',
    US: '🇺🇸',
    INT: '🌍',
};

export default function RadioMapPage() {
    const { t } = useTranslation();
    const { language, customStations } = useSettingsStore();
    const { setCurrentItem } = usePlayerStore();
    const { isFavorite, toggleFavorite } = useFavoritesStore();
    const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

    const allStations = [...defaultStations, ...customStations];
    const stationsByCountry: Record<string, Station[]> = {};

    allStations.forEach((s) => {
        if (!stationsByCountry[s.country]) stationsByCountry[s.country] = [];
        stationsByCountry[s.country].push(s);
    });

    const countryKeys = Object.keys(stationsByCountry);

    const selectedStations = selectedCountry ? stationsByCountry[selectedCountry] || [] : [];

    return (
        <div className="page-content has-mini-player">
            <h1 className="page-title">{t('radioMap')}</h1>

            {/* Simplified World Map Illustration */}
            <div className="radio-map-container">
                <svg viewBox="0 0 800 400" className="world-map-svg" xmlns="http://www.w3.org/2000/svg">
                    {/* Simplified continent shapes */}
                    {/* North America */}
                    <path
                        className={selectedCountry === 'US' ? 'active' : countryKeys.includes('US') ? 'highlighted' : ''}
                        onClick={() => setSelectedCountry(selectedCountry === 'US' ? null : 'US')}
                        d="M120,60 L180,50 L220,70 L240,100 L230,140 L200,170 L180,200 L140,190 L100,160 L80,120 L90,80 Z"
                    />
                    {/* South America */}
                    <path
                        d="M200,210 L230,220 L250,260 L240,310 L220,350 L190,360 L170,330 L175,280 L185,240 Z"
                        style={{ cursor: 'default' }}
                    />
                    {/* Europe */}
                    <path
                        className={selectedCountry === 'GB' ? 'active' : countryKeys.includes('GB') ? 'highlighted' : ''}
                        onClick={() => setSelectedCountry(selectedCountry === 'GB' ? null : 'GB')}
                        d="M370,50 L420,45 L450,60 L460,90 L440,120 L410,130 L380,110 L360,80 Z"
                    />
                    {/* Africa */}
                    <path
                        d="M380,150 L430,140 L460,170 L470,220 L450,280 L420,310 L380,300 L360,260 L355,200 Z"
                        style={{ cursor: 'default' }}
                    />
                    {/* Asia / China */}
                    <path
                        className={selectedCountry === 'CN' ? 'active' : countryKeys.includes('CN') ? 'highlighted' : ''}
                        onClick={() => setSelectedCountry(selectedCountry === 'CN' ? null : 'CN')}
                        d="M480,50 L560,40 L640,60 L680,90 L670,140 L640,170 L580,180 L520,160 L490,130 L470,90 Z"
                    />
                    {/* Australia */}
                    <path
                        d="M600,260 L670,250 L710,270 L720,310 L690,340 L640,350 L610,320 L600,290 Z"
                        style={{ cursor: 'default' }}
                    />

                    {/* Country labels with pulse */}
                    {countryKeys.map((code) => {
                        const positions: Record<string, [number, number]> = {
                            US: [170, 130],
                            GB: [410, 85],
                            CN: [580, 110],
                            INT: [400, 350],
                        };
                        const pos = positions[code] || [400, 200];
                        return (
                            <g key={code} onClick={() => setSelectedCountry(selectedCountry === code ? null : code)} style={{ cursor: 'pointer' }}>
                                <circle
                                    cx={pos[0]}
                                    cy={pos[1]}
                                    r="8"
                                    fill="var(--accent)"
                                    className={selectedCountry === code ? '' : 'map-pulse'}
                                    opacity={selectedCountry === code ? 1 : 0.7}
                                />
                                <circle
                                    cx={pos[0]}
                                    cy={pos[1]}
                                    r="3"
                                    fill="#fff"
                                />
                            </g>
                        );
                    })}
                </svg>
            </div>

            {/* Country selection cards */}
            <div className="country-list">
                {countryKeys.map((code) => (
                    <div
                        key={code}
                        className={`country-card ${selectedCountry === code ? 'active' : ''}`}
                        onClick={() => setSelectedCountry(selectedCountry === code ? null : code)}
                    >
                        <div className="country-flag">{countryFlags[code] || '🌐'}</div>
                        <div className="country-name">
                            {countries[code]?.[language] || countries[code]?.en || code}
                        </div>
                        <div className="country-count">
                            {stationsByCountry[code].length} {t('liveRadio')}
                        </div>
                    </div>
                ))}
            </div>

            {/* Station list for selected country */}
            {selectedCountry && (
                <div className="map-station-list fade-in">
                    {selectedStations.map((station) => (
                        <div
                            key={station.id}
                            className="map-station-item"
                            onClick={() => setCurrentItem(station)}
                        >
                            <div
                                className="map-station-dot"
                                style={{ background: getStationCover(station) }}
                            >
                                <svg viewBox="0 0 24 24" fill="#fff" width="16" height="16">
                                    <polygon points="5 3 19 12 5 21 5 3" />
                                </svg>
                            </div>
                            <div className="map-station-info">
                                <div className="map-station-name">
                                    {station.name[language] || station.name.en}
                                </div>
                                <div className="map-station-desc">
                                    {station.description[language] || station.description.en}
                                </div>
                            </div>
                            <button
                                className={`card-fav ${isFavorite(station.id) ? 'favorited' : ''}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleFavorite(station.id);
                                }}
                                style={{ position: 'relative', width: 32, height: 32, background: 'transparent' }}
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
