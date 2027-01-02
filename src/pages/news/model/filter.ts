import { type Language } from '@/shared/config';

export type NewsKind = 'new' | 'better' | 'fixed';

export type LocalizedNewsItem = {
  id: number;
  kind: NewsKind;
  text: string;
  // "teacher": about the teacher's tools, so only the teacher sees it
  audience?: 'teacher';
  // the learned languages it is about (German verb tables: ["de"]); left out when it is about all of them
  languages?: Language[];
};

export type LocalizedNewsDay = {
  // YYYY-MM-DD
  date: string;
  items: LocalizedNewsItem[];
};

export const NEWS_TABS = ['new', 'fixed'] as const;
export type NewsTab = (typeof NEWS_TABS)[number];
// Whose news the teacher reads; a student always gets the students' news.
export const NEWS_AUDIENCES = ['all', 'student', 'teacher'] as const;
export type NewsAudience = (typeof NEWS_AUDIENCES)[number];

/** The days with the items one tab shows, newest first, without the days left empty: for one
    language, the items about it and those about every language; for one audience, its items. */
export const newsFor = (
  days: LocalizedNewsDay[],
  { tab, language, audience }: { tab: NewsTab; language: Language | 'all'; audience: NewsAudience }
): LocalizedNewsDay[] => {
  return days
    .map((day) => ({
      ...day,
      items: day.items.filter(
        (item) =>
          (item.kind === 'fixed') === (tab === 'fixed') &&
          (language === 'all' || !item.languages || item.languages.includes(language)) &&
          (audience === 'all' || (item.audience === 'teacher') === (audience === 'teacher'))
      ),
    }))
    .filter((day) => day.items.length);
};
