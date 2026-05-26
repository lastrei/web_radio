import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { defaultStations, categories, getCategoryLabel, getCountryLabel } from '../data/stations';
import { useSettingsStore } from '../store/useSettingsStore';
import { PlayableItem, usePlayerStore } from '../store/usePlayerStore';
import StationCard from '../components/StationCard';

export default function DiscoverPage() {
    const { t } = useTranslation();
    const { language, customStations, stationViewMode, setStationViewMode } = useSettingsStore();
    const { setCurrentItem } = usePlayerStore();
    const [activeCategory, setActiveCategory] = useState('all');
    const [activeCountry, setActiveCountry] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const allItems: PlayableItem[] = useMemo(() => {
        return [...defaultStations, ...customStations];
    }, [customStations]);

    const countryOptions = useMemo(() => {
        const countryCodes = Array.from(new Set(allItems.map((item) => item.country)));
        return ['all', ...countryCodes.sort((a, b) => {
            if (a === 'CN') return -1;
            if (b === 'CN') return 1;
            return getCountryLabel(a, language).localeCompare(getCountryLabel(b, language));
        })];
    }, [allItems, language]);

    const chinaCount = useMemo(
        () => allItems.filter((item) => item.country === 'CN').length,
        [allItems]
    );

    const filteredItems = useMemo(() => {
        let items = allItems;

        if (activeCategory !== 'all') {
            items = items.filter((item) => item.category === activeCategory);
        }

        if (activeCountry !== 'all') {
            items = items.filter((item) => item.country === activeCountry);
        }

        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            items = items.filter(
                (item) =>
                    item.name.zh?.toLowerCase().includes(q) ||
                    item.name.en?.toLowerCase().includes(q) ||
                    item.description.zh?.toLowerCase().includes(q) ||
                    item.description.en?.toLowerCase().includes(q)
            );
        }

        return items;
    }, [allItems, activeCategory, activeCountry, searchQuery]);

    const handlePreset = (category: string, country = 'CN') => {
        setActiveCategory(category);
        setActiveCountry(country);
        setSearchQuery('');
    };

    const handleSurprise = () => {
        const pool = filteredItems.length > 0 ? filteredItems : allItems;
        const item = pool[Math.floor(Math.random() * pool.length)];
        if (item) setCurrentItem(item);
    };

    return (
        <div className="page-content has-mini-player">
            <div className="discover-header">
                <div>
                    <h1 className="page-title">{t('discover')}</h1>
                    <div className="discover-subtitle">
                        {t('discoverSummary', { total: allItems.length, china: chinaCount })}
                    </div>
                </div>
                <button className="surprise-btn" onClick={handleSurprise}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 3h5v5" />
                        <path d="M4 20 21 3" />
                        <path d="M21 16v5h-5" />
                        <path d="m15 15 6 6" />
                        <path d="m4 4 5 5" />
                    </svg>
                    <span>{t('surpriseMe')}</span>
                </button>
            </div>

            <div className="search-bar">
                <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                </svg>
                <input
                    type="text"
                    placeholder={t('search')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="preset-grid">
                <button onClick={() => handlePreset('all', 'CN')}>
                    <span>{chinaCount}</span>
                    {t('presetChina')}
                </button>
                <button onClick={() => handlePreset('traffic')}>
                    <span>{getCategoryLabel('traffic', language)}</span>
                    {t('presetCommute')}
                </button>
                <button onClick={() => handlePreset('economy')}>
                    <span>{getCategoryLabel('economy', language)}</span>
                    {t('presetMarket')}
                </button>
                <button onClick={() => handlePreset('story')}>
                    <span>{getCategoryLabel('story', language)}</span>
                    {t('presetStories')}
                </button>
            </div>

            <div className="category-chips">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        className={`chip ${activeCategory === cat.id ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat.id)}
                    >
                        {cat.name[language] || cat.name.en}
                    </button>
                ))}
            </div>

            <div className="category-chips country-chips">
                {countryOptions.map((code) => (
                    <button
                        key={code}
                        className={`chip ${activeCountry === code ? 'active' : ''}`}
                        onClick={() => setActiveCountry(code)}
                    >
                        {code === 'all' ? t('allRegions') : getCountryLabel(code, language)}
                    </button>
                ))}
            </div>

            <div className="discover-toolbar">
                <div className="result-count">
                    {t('resultCount', { count: filteredItems.length })}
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
                {filteredItems.map((item) => (
                    <StationCard key={item.id} item={item} variant={stationViewMode} />
                ))}
            </div>
        </div>
    );
}
