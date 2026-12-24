import { type FC, useEffect, useState } from 'react';

import {
  type Bank,
  type Lesson,
  lessonWords,
  parseNextLesson,
  prepareRound,
} from '@/entities/lesson';
import { getProgress } from '@/entities/word';
import { WordQuiz } from '@/features/quiz';
import { useTranslation } from '@/shared/i18n';
import { load, save } from '@/shared/lib/storage';
import { Button } from '@/shared/ui/controls';

import { homeCards } from '../i18n/homeCards';
import styles from './HomeLessonCards.module.css';

// How long before a lesson the round is offered.
const AHEAD = 24 * 60 * 60 * 1000;

type PrepareCardProps = {
  // the newest lesson in the document: the one before the next
  lesson: Lesson;
  docText: string;
  bank: Bank;
  hasClaude: boolean;
  docId: string;
};

const PrepareCard: FC<PrepareCardProps> = ({ lesson, docText, bank, hasClaude, docId }) => {
  const { t, locale } = useTranslation(homeCards);
  const [revising, setRevising] = useState(false);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);

    return () => window.clearInterval(timer);
  }, []);

  const next = parseNextLesson(docText, now);
  const upcoming =
    next != null && next !== 'unconfirmed' && next.state === 'upcoming' ? next : null;
  // one mark per lesson time, so the next lesson starts unmarked
  const doneKey = upcoming ? `prepared:${docId}:${upcoming.start.getTime()}` : '';

  const [completedKey, setCompletedKey] = useState<string | null>(null);

  const done = !!doneKey && (completedKey === doneKey || load(doneKey) === true);

  if (!upcoming || !upcoming.hasTime) {
    return null;
  }

  const until = upcoming.start.getTime() - now.getTime();

  if (until <= 0 || until > AHEAD) {
    return null;
  }

  const words = lessonWords(lesson, bank, hasClaude);

  if (revising) {
    return (
      <section className={`${styles['home-card']} exercise`}>
        <WordQuiz
          title={t('prepareTitle')}
          closeLabel={t('backHome')}
          onClose={() => setRevising(false)}
          onRoundEnd={() => {
            save(doneKey, true);
            setCompletedKey(doneKey);
          }}
          make={() => prepareRound(words, bank, getProgress())}
        />
      </section>
    );
  }

  const time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(
    upcoming.start
  );
  const today = upcoming.start.toDateString() === now.toDateString();

  return (
    <section className={`${styles['home-card']} prepare-card`}>
      <div className={styles['home-card-head']}>
        <h2>{today ? t('prepareToday', { time }) : t('prepareTomorrow', { time })}</h2>
      </div>
      <p className="hint">{t('prepareHint', { n: lesson.n })}</p>
      {done && (
        <p className="feedback ok" role="status">
          {t('prepareDone')}
        </p>
      )}
      <div className="row-actions">
        <Button variant={done ? undefined : 'primary'} onClick={() => setRevising(true)}>
          {done ? t('prepareAgain') : t('prepareButton')}
        </Button>
      </div>
    </section>
  );
};

export default PrepareCard;
