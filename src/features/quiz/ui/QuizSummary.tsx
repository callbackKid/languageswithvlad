import type { FC } from 'react';

import { type Language, useTranslationLanguage } from '@/shared/config';
import { common, exercises, useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';

import styles from './WordQuiz.module.css';

export type MissedQuizItem = {
  asked: string;
  answer: string;
  language: Language;
};

type QuizSummaryProps = {
  score: number;
  total: number;
  missed: MissedQuizItem[];
  review: { title: string; none: string } | undefined;
  onNextRound: () => void;
};

const QuizSummary: FC<QuizSummaryProps> = ({ score, total, missed, review, onNextRound }) => {
  const { t } = useTranslation(common);
  const { t: tx } = useTranslation(exercises);
  const translationOf = useTranslationLanguage();

  return (
    <>
      <p className="score">{t('scoreLine', { score, total })}</p>
      {review &&
        (missed.length ? (
          <section className={styles['quiz-missed']}>
            <h3>{review.title}</h3>
            <ul>
              {missed.map((item) => (
                <li key={item.asked + item.answer}>
                  <span className="fr" lang={item.language}>
                    {item.answer}
                  </span>
                  <span className="ru" lang={translationOf(item.language)}>
                    {item.asked}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <p className="hint">{review.none}</p>
        ))}
      <div className="row-actions">
        <Button variant="primary" autoFocus onClick={onNextRound}>
          {tx('nextRound')}
        </Button>
      </div>
    </>
  );
};

export default QuizSummary;
