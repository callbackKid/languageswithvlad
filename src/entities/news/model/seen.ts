import { loadText, save } from '@/shared/lib/storage';

// The latest archive day also uses this date. Keep it available without loading the archive.
export const LATEST_NEWS_DATE = '2026-12-07';
const SEEN_KEY = 'news-seen';

// True while the student has not yet opened News since LATEST_NEWS_DATE.
export const hasUnseenNews = () => (loadText(SEEN_KEY) ?? '') < LATEST_NEWS_DATE;
// Records that the student has seen News up to LATEST_NEWS_DATE.
export const markNewsSeen = () => save(SEEN_KEY, LATEST_NEWS_DATE);
