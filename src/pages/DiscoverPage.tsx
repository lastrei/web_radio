import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { defaultStations, categories } from '../data/stations';
import { useSettingsStore } from '../store/useSettingsStore';
import { PlayableItem } from '../store/usePlayerStore';
import StationCard from '../components/StationCard';

export default function DiscoverPage() {
    const { t } = useTranslation();
    const { language, customStations } = useSettingsStore();
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const allItems: PlayableItem[] = useMemo(() => {
        return [...defaultStations, ...customStations];
    }, [customStations]);

    const filteredItems = useMemo(() => {
        let items = allItems;

        if (activeCategory !== 'all') {
            items = items.filter((item) => item.category === activeCategory);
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
    }, [allItems, activeCategory, searchQuery]);

    return (
        <div className="page-content has-mini-player">
            <h1 className="page-title">{t('discover')}</h1>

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

            <div className="station-grid">
                {filteredItems.map((item) => (
                    <StationCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
}
