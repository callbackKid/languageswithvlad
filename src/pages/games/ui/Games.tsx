import type { FC } from 'react';

import { type Bank, type Lesson, BankNote, languageOfLesson } from '@/entities/lesson';
import { useTranslation } from '@/shared/i18n';
import PageHead from '@/shared/ui/PageHead';

import { games as gamesMessages } from '../i18n/games';
import { CrosswordWidget } from './Crossword';

type GamesProps = {
  bank: Bank;
  lessons: Lesson[];
};

const Games: FC<GamesProps> = ({ bank, lessons }) => {
  const { t } = useTranslation(gamesMessages);

  const newest = lessons[lessons.length - 1];
  const previous = lessons[lessons.length - 2];
  // The crossword takes the words of the last two lessons, in the language of the last one.
  const crosswordLessons = new Set([newest?.key, previous?.key]);
  const crosswordLanguage =
    bank.words.find((word) => word.lesson === newest?.key)?.language ??
    (newest ? languageOfLesson(newest) : 'fr');
  const crosswordWords = bank.words.filter(
    (word) =>
      word.lesson !== undefined &&
      crosswordLessons.has(word.lesson) &&
      (word.language ?? 'fr') === crosswordLanguage
  );
  const emptyState = !bank.pending ? <p className="empty">{t('notEnoughWords')}</p> : null;

  return (
    <>
      <PageHead guide="games" title={t('pageTitle')}>
        {t('pageIntro')}
      </PageHead>
      <BankNote bank={bank} />
      {crosswordWords.length > 0 ? (
        <CrosswordWidget
          key={crosswordWords.map((word) => `${word.fr}:${word.ru}`).join('|')}
          words={crosswordWords}
          language={crosswordLanguage}
          empty={emptyState}
        />
      ) : (
        emptyState
      )}
    </>
  );
};

export default Games;
