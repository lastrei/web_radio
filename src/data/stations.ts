export interface Station {
    id: string;
    name: Record<string, string>;
    description: Record<string, string>;
    streamUrl: string;
    cover: string;
    category: string;
    country: string;
    type: 'radio';
    isCustom?: boolean;
}

export const defaultStations: Station[] = [
    // ===== UK BBC =====
    {
        id: 'bbc-radio1',
        name: { zh: 'BBC Radio 1', en: 'BBC Radio 1' },
        description: { zh: '英国流行音乐电台', en: 'UK Pop & Chart Music' },
        streamUrl: 'http://as-hls-ww-live.akamaized.net/pool_01505109/live/ww/bbc_radio_one/bbc_radio_one.isml/bbc_radio_one-audio%3D96000.norewind.m3u8',
        cover: '',
        category: 'music',
        country: 'GB',
        type: 'radio',
    },
    {
        id: 'bbc-radio2',
        name: { zh: 'BBC Radio 2', en: 'BBC Radio 2' },
        description: { zh: '英国成人流行音乐', en: 'UK Adult Pop & Entertainment' },
        streamUrl: 'http://as-hls-ww-live.akamaized.net/pool_74208725/live/ww/bbc_radio_two/bbc_radio_two.isml/bbc_radio_two-audio%3D96000.norewind.m3u8',
        cover: '',
        category: 'music',
        country: 'GB',
        type: 'radio',
    },
    {
        id: 'bbc-radio3',
        name: { zh: 'BBC Radio 3', en: 'BBC Radio 3' },
        description: { zh: '古典音乐与文化', en: 'Classical Music & Arts' },
        streamUrl: 'http://as-hls-ww-live.akamaized.net/pool_23461179/live/ww/bbc_radio_three/bbc_radio_three.isml/bbc_radio_three-audio%3D96000.norewind.m3u8',
        cover: '',
        category: 'music',
        country: 'GB',
        type: 'radio',
    },
    {
        id: 'bbc-radio4',
        name: { zh: 'BBC Radio 4', en: 'BBC Radio 4' },
        description: { zh: '深度新闻与纪录片', en: 'News, Drama & Documentaries' },
        streamUrl: 'http://as-hls-ww-live.akamaized.net/pool_55057080/live/ww/bbc_radio_fourfm/bbc_radio_fourfm.isml/bbc_radio_fourfm-audio%3D96000.norewind.m3u8',
        cover: '',
        category: 'news',
        country: 'GB',
        type: 'radio',
    },
    {
        id: 'bbc-6music',
        name: { zh: 'BBC Radio 6 Music', en: 'BBC Radio 6 Music' },
        description: { zh: '另类与独立音乐', en: 'Alternative & Indie Music' },
        streamUrl: 'http://as-hls-ww-live.akamaized.net/pool_81827798/live/ww/bbc_6music/bbc_6music.isml/bbc_6music-audio%3D96000.norewind.m3u8',
        cover: '',
        category: 'music',
        country: 'GB',
        type: 'radio',
    },
    {
        id: 'bbc-world',
        name: { zh: 'BBC 世界频道', en: 'BBC World Service' },
        description: { zh: '全球新闻广播', en: 'International News & Analysis' },
        streamUrl: 'http://stream.live.vc.bbcmedia.co.uk/bbc_world_service',
        cover: '',
        category: 'news',
        country: 'GB',
        type: 'radio',
    },
    // ===== USA =====
    {
        id: 'npr-live',
        name: { zh: 'NPR 全国公共广播', en: 'NPR Live' },
        description: { zh: '美国公共广播24小时节目', en: 'National Public Radio 24h Stream' },
        streamUrl: 'https://npr-ice.streamguys1.com/live.mp3',
        cover: '',
        category: 'news',
        country: 'US',
        type: 'radio',
    },
    // ===== International Music =====
    {
        id: 'classic-fm',
        name: { zh: 'Classic FM', en: 'Classic FM' },
        description: { zh: '英国经典音乐电台', en: 'UK Classical Music Radio' },
        streamUrl: 'http://media-ice.musicradio.com/ClassicFMMP3',
        cover: '',
        category: 'music',
        country: 'GB',
        type: 'radio',
    },
    {
        id: 'jazz-fm',
        name: { zh: 'Jazz FM', en: 'Jazz FM' },
        description: { zh: '爵士与灵魂乐', en: 'Jazz, Soul & Blues' },
        streamUrl: 'http://edge-bauerall-01-gos2.sharp-stream.com/jazz.mp3',
        cover: '',
        category: 'music',
        country: 'GB',
        type: 'radio',
    },
    {
        id: 'smooth-radio',
        name: { zh: 'Smooth Radio', en: 'Smooth Radio' },
        description: { zh: '轻松流行音乐', en: 'Relaxing Pop & Easy Listening' },
        streamUrl: 'http://media-ice.musicradio.com/SmoothUKMP3',
        cover: '',
        category: 'music',
        country: 'GB',
        type: 'radio',
    },
    // ===== Lofi & Chill Zone =====
    {
        id: 'lofi-radio',
        name: { zh: 'Lofi Hip Hop', en: 'Lofi Hip Hop Radio' },
        description: { zh: '放松/学习用 Lo-fi 音乐', en: 'Beats to Relax/Study To' },
        streamUrl: 'https://play.streamafrica.net/lofiradio',
        cover: '',
        category: 'lofi',
        country: 'INT',
        type: 'radio',
    },
    {
        id: 'lofi-france-culture',
        name: { zh: 'France Culture Lofi', en: 'France Culture Lofi' },
        description: { zh: '法国文化电台 Lofi 频道', en: 'French Culture Radio Lofi Channel' },
        streamUrl: 'http://direct.franceculture.fr/live/franceculture-lofi.mp3',
        cover: '',
        category: 'lofi',
        country: 'INT',
        type: 'radio',
    },
    {
        id: 'lofi-mouv',
        name: { zh: 'Mouv Lofi', en: 'Mouv Lofi' },
        description: { zh: '法国 Mouv 电台 Lofi 频道', en: 'French Mouv Radio Lofi' },
        streamUrl: 'http://direct.mouv.fr/live/mouv-lofi.mp3',
        cover: '',
        category: 'lofi',
        country: 'INT',
        type: 'radio',
    },
    {
        id: 'lofi-247',
        name: { zh: '24/7 Lofi Radio', en: '24/7 Lofi Radio' },
        description: { zh: '全天候 Lofi 音乐电台', en: '24/7 Lofi Beats Stream' },
        streamUrl: 'http://ec3.yesstreaming.net:3750/stream',
        cover: '',
        category: 'lofi',
        country: 'INT',
        type: 'radio',
    },
    {
        id: 'chillhop-radio',
        name: { zh: 'Chillhop Radio', en: 'Chillhop Radio' },
        description: { zh: 'Chillhop 音乐 — 放松冥想', en: 'Chillhop Music — Chill & Relax' },
        streamUrl: 'https://streams.fluxfm.de/Chillhop/mp3-128/streams.fluxfm.de/',
        cover: '',
        category: 'lofi',
        country: 'INT',
        type: 'radio',
    },
    {
        id: 'lofi-hiphop-hearme',
        name: { zh: 'Lofi HipHop FM', en: 'Lofi HipHop FM' },
        description: { zh: '嘻哈风 Lofi 节拍', en: 'Lofi HipHop Beats' },
        streamUrl: 'https://hearme.fm/radio/lofi-hiphop',
        cover: '',
        category: 'lofi',
        country: 'INT',
        type: 'radio',
    },
    {
        id: 'lofi-lounge',
        name: { zh: 'Lofi Lounge & Chill', en: 'Lofi Lounge & Chill' },
        description: { zh: '沙发音乐 — 放松氛围', en: 'Lounge Vibes — Easy Listening' },
        streamUrl: 'https://hearme.fm/radio/lofi-lounge-n-chill',
        cover: '',
        category: 'lofi',
        country: 'INT',
        type: 'radio',
    },
];

// Generate gradient covers based on station id
export function getStationCover(station: Station): string {
    const gradients: Record<string, string> = {
        'bbc-radio1': 'linear-gradient(135deg, #000000, #434343)',
        'bbc-radio2': 'linear-gradient(135deg, #ff6f00, #ffa000)',
        'bbc-radio3': 'linear-gradient(135deg, #b71c1c, #e53935)',
        'bbc-radio4': 'linear-gradient(135deg, #0d47a1, #1976d2)',
        'bbc-6music': 'linear-gradient(135deg, #00c853, #69f0ae)',
        'bbc-world': 'linear-gradient(135deg, #880e4f, #e91e63)',
        'npr-live': 'linear-gradient(135deg, #1a237e, #3f51b5)',
        'classic-fm': 'linear-gradient(135deg, #311b92, #7c4dff)',
        'jazz-fm': 'linear-gradient(135deg, #bf360c, #ff6e40)',
        'smooth-radio': 'linear-gradient(135deg, #006064, #00acc1)',
        'lofi-radio': 'linear-gradient(135deg, #4a148c, #ce93d8)',
        'lofi-france-culture': 'linear-gradient(135deg, #1b5e20, #66bb6a)',
        'lofi-mouv': 'linear-gradient(135deg, #e65100, #ffab40)',
        'lofi-247': 'linear-gradient(135deg, #283593, #7986cb)',
        'chillhop-radio': 'linear-gradient(135deg, #4e342e, #a1887f)',
        'lofi-hiphop-hearme': 'linear-gradient(135deg, #6a1b9a, #ba68c8)',
        'lofi-lounge': 'linear-gradient(135deg, #00695c, #4db6ac)',
    };
    return gradients[station.id] || 'linear-gradient(135deg, #37474f, #78909c)';
}

export const categories = [
    { id: 'all', name: { zh: '全部', en: 'All' } },
    { id: 'lofi', name: { zh: 'Lofi', en: 'Lofi' } },
    { id: 'music', name: { zh: '音乐', en: 'Music' } },
    { id: 'news', name: { zh: '新闻', en: 'News' } },
];

export const countries: Record<string, Record<string, string>> = {
    GB: { zh: '英国', en: 'United Kingdom' },
    US: { zh: '美国', en: 'United States' },
    INT: { zh: '国际', en: 'International' },
};
