import { type UiLanguage, useLocalizedResource } from '@/shared/i18n';

import { type LocalizedNewsDay } from './filter';

const cache = new Map<UiLanguage, LocalizedNewsDay[]>();

const loadNewsDays = async (language: UiLanguage): Promise<LocalizedNewsDay[]> => {
  switch (language) {
    case 'en':
      return (await import('virtual:news-days-en')).default;
    case 'ru':
      return (await import('virtual:news-days-ru')).default;
    case 'fr':
      return (await import('virtual:news-days-fr')).default;
    case 'de':
      return (await import('virtual:news-days-de')).default;
    case 'es':
      return (await import('virtual:news-days-es')).default;
    case 'pt':
      return (await import('virtual:news-days-pt')).default;
    case 'it':
      return (await import('virtual:news-days-it')).default;
  }
};

export const useNewsDays = (language: UiLanguage) =>
  useLocalizedResource(language, loadNewsDays, cache);
