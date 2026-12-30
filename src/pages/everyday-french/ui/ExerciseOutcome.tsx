import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { FC } from 'react';

import { common, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';
import { Button } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';

import { everydayFrenchText } from '../i18n/everydayFrench';
import styles from './EnglishGrammar.module.css';

export type NextLessonLink = {
  path: string;
  title: string;
};

type ExerciseOutcomeProps = {
  title: string;
  score: number;
  total: number;
  masteredBanner?: string;
  nextLesson?: NextLessonLink;
  onRestart: () => void;
  onClose: () => void;
};

const ExerciseOutcome: FC<ExerciseOutcomeProps> = ({
  title,
  score,
  total,
  masteredBanner,
  nextLesson,
  onRestart,
  onClose,
}) => {
  const { t } = useTranslation(everydayFrenchText);
  const commonText = useTranslation(common);

  return (
    <div className="ex">
      <ExerciseHead title={title} onClose={onClose} closeLabel={t('backToTopic')} />
      {masteredBanner && (
        <p className={styles['mastered-banner']} role="status">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>{masteredBanner}</span>
        </p>
      )}
      <p className="score">{commonText.t('scoreLine', { score, total })}</p>
      <div className="row-actions">
        {nextLesson && (
          <a
            className={`btn primary ${styles['next-lesson-cta']}`}
            href={hrefFor(nextLesson.path)}
            onClick={(event) => followLink(event, nextLesson.path)}
          >
            {t('nextLessonButton', { title: nextLesson.title })}
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        )}
        <Button variant={nextLesson ? undefined : 'primary'} onClick={onRestart}>
          {t('again')}
        </Button>
        <Button onClick={onClose}>{t('backToTopic')}</Button>
      </div>
    </div>
  );
};

export default ExerciseOutcome;
