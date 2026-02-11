export interface PodcastEpisode {
    title: string;
    audioUrl: string;
    description?: string;
    pubDate?: string;
}

export interface Podcast {
    id: string;
    name: Record<string, string>;
    description: Record<string, string>;
    feedUrl: string;
    cover: string;
    category: string;
    country: string;
    type: 'podcast';
    isCustom?: boolean;
    // Cached episodes (loaded at runtime)
    episodes?: PodcastEpisode[];
    // Loading state
    loading?: boolean;
    error?: boolean;
}

export const defaultPodcasts: Podcast[] = [
    {
        id: 'storyfm',
        name: { zh: '故事FM', en: 'Story FM' },
        description: { zh: '用你的声音，讲述你的故事', en: 'Real stories told by real people' },
        feedUrl: 'https://storyfm.cn/feed/episodes',
        cover: '',
        category: 'podcast',
        country: 'CN',
        type: 'podcast',
    },
    {
        id: 'rtgp',
        name: { zh: '日谈公园', en: 'Ritan Park Podcast' },
        description: { zh: '聊天、吹牛、讲故事', en: 'Conversations, stories & fun talks' },
        feedUrl: 'https://feeds.fireside.fm/rtgp/rss',
        cover: '',
        category: 'podcast',
        country: 'CN',
        type: 'podcast',
    },
    {
        id: 'the-daily',
        name: { zh: '纽约时报日报', en: 'The Daily' },
        description: { zh: '《纽约时报》每日新闻播客', en: 'Daily news from The New York Times' },
        feedUrl: 'https://feeds.simplecast.com/54nAGcIl',
        cover: '',
        category: 'podcast',
        country: 'US',
        type: 'podcast',
    },
    {
        id: 'npr-upfirst',
        name: { zh: 'NPR 早间快报', en: 'NPR Up First' },
        description: { zh: '10分钟了解每日要闻', en: "The day's top stories in 10 minutes" },
        feedUrl: 'https://feeds.npr.org/510318/podcast.xml',
        cover: '',
        category: 'podcast',
        country: 'US',
        type: 'podcast',
    },
    {
        id: 'ted-daily',
        name: { zh: 'TED 每日演讲', en: 'TED Talks Daily' },
        description: { zh: '每日精选 TED 演讲', en: 'Daily curated TED Talks' },
        feedUrl: 'https://feeds.feedburner.com/TEDTalks_audio',
        cover: '',
        category: 'podcast',
        country: 'US',
        type: 'podcast',
    },
    {
        id: 'lex-fridman',
        name: { zh: 'Lex Fridman 播客', en: 'Lex Fridman Podcast' },
        description: { zh: '科技、AI 与人性的深度对话', en: 'Deep conversations on AI, tech & humanity' },
        feedUrl: 'https://lexfridman.com/feed/podcast/',
        cover: '',
        category: 'podcast',
        country: 'US',
        type: 'podcast',
    },
    {
        id: 'se-radio',
        name: { zh: '软件工程广播', en: 'Software Engineering Radio' },
        description: { zh: '面向专业开发者的播客', en: 'Podcast for professional developers' },
        feedUrl: 'https://seradio.libsyn.com/rss',
        cover: '',
        category: 'podcast',
        country: 'US',
        type: 'podcast',
    },
];

export function getPodcastCover(podcast: Podcast): string {
    const gradients: Record<string, string> = {
        'storyfm': 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
        'rtgp': 'linear-gradient(135deg, #0be881, #05c46b)',
        'the-daily': 'linear-gradient(135deg, #575fcf, #3c40c6)',
        'npr-upfirst': 'linear-gradient(135deg, #1e90ff, #0c2461)',
        'ted-daily': 'linear-gradient(135deg, #e74c3c, #c0392b)',
        'lex-fridman': 'linear-gradient(135deg, #2c3e50, #4a69bd)',
        'se-radio': 'linear-gradient(135deg, #e58e26, #fa983a)',
    };
    return gradients[podcast.id] || 'linear-gradient(135deg, #686de0, #4834d4)';
}

/**
 * Parse an RSS feed URL and extract podcast episodes via a CORS proxy.
 * Returns the latest episodes with their audio URLs.
 */
export async function fetchPodcastEpisodes(feedUrl: string): Promise<PodcastEpisode[]> {
    try {
        // Use a public CORS proxy to fetch the RSS feed
        const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(feedUrl)}`;
        const response = await fetch(proxyUrl);
        if (!response.ok) throw new Error('Fetch failed');

        const text = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(text, 'text/xml');

        const items = doc.querySelectorAll('item');
        const episodes: PodcastEpisode[] = [];

        items.forEach((item, index) => {
            if (index >= 20) return; // Limit to latest 20 episodes

            const title = item.querySelector('title')?.textContent || `Episode ${index + 1}`;
            const enclosure = item.querySelector('enclosure');
            const audioUrl = enclosure?.getAttribute('url') || '';
            const description = item.querySelector('description')?.textContent || '';
            const pubDate = item.querySelector('pubDate')?.textContent || '';

            if (audioUrl) {
                episodes.push({ title, audioUrl, description, pubDate });
            }
        });

        return episodes;
    } catch (error) {
        console.error('Failed to fetch podcast episodes:', error);
        return [];
    }
}
