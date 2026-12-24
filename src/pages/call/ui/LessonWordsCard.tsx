import type { FC } from 'react';

import { type Bank, type Lesson, keyWordsFirst } from '@/entities/lesson';
import { lessonPath, useTranslationLanguage } from '@/shared/config';
import { call, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';
import CallCard from '@/shared/ui/CallCard';
import Speak from '@/shared/ui/Speak';
import { KeyBadge } from '@/widgets/word-list';

import styles from './LessonWordsCard.module.css';

type LessonWordsCardProps = {
  bank: Bank;
  lesson: Lesson | null;
};

const LessonWordsCard: FC<LessonWordsCardProps> = ({ bank, lesson }) => {
  const { t } = useTranslation(call);
  const translationOf = useTranslationLanguage();

  const words = keyWordsFirst(
    lesson ? bank.words.filter((word) => word.lesson === lesson.key) : []
  );

  return (
    <CallCard
      id="words"
      title={t('wordsTitle')}
      actions={
        <>
          {lesson && (
            <a
              className="open-link"
              href={hrefFor(lessonPath(lesson.key))}
              onClick={(event) => followLink(event, lessonPath(lesson.key))}
            >
              {t('openLesson')} →
            </a>
          )}
        </>
      }
    >
      {words.length ? (
        <ul className={styles['call-words']}>
          {words.map((word) => (
            <li key={word.fr}>
              <span className="fr" lang={word.language ?? 'fr'}>
                {word.fr}
                {word.key && (
                  <>
                    {' '}
                    <KeyBadge />
                  </>
                )}
              </span>
              <span className="ru" data-no-word-actions lang={translationOf(word.language)}>
                {word.ru}
              </span>
              <Speak text={word.fr} language={word.language ?? 'fr'} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty">{t('noWords')}</p>
      )}
    </CallCard>
  );
};

export default LessonWordsCard;
