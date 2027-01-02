import { type Message, type UiLanguage, useLocalizedResource } from '@/shared/i18n';

import { type TutorialKey } from '../i18n/tutorial';

export type TutorialMessages = Record<TutorialKey, Message>;

const cache = new Map<UiLanguage, TutorialMessages>();

const loadTutorialMessages = async (language: UiLanguage): Promise<TutorialMessages> => {
  switch (language) {
    case 'en':
      return (await import('virtual:tutorial-messages-en')).default;
    case 'ru':
      return (await import('virtual:tutorial-messages-ru')).default;
    case 'fr':
      return (await import('virtual:tutorial-messages-fr')).default;
    case 'de':
      return (await import('virtual:tutorial-messages-de')).default;
    case 'es':
      return (await import('virtual:tutorial-messages-es')).default;
    case 'pt':
      return (await import('virtual:tutorial-messages-pt')).default;
    case 'it':
      return (await import('virtual:tutorial-messages-it')).default;
  }
};

export const useTutorialMessages = (language: UiLanguage) =>
  useLocalizedResource(language, loadTutorialMessages, cache);
