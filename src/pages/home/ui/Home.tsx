import { type FC, useMemo } from 'react';

import { findHomework, homeworkKey } from '@/entities/homework';
import { type Bank, type Lesson, BankNote, buildQuiz, pickForms } from '@/entities/lesson';
import { dailyStats, isLearned, useProgress, wordStatOf } from '@/entities/word';
import { WordQuiz } from '@/features/quiz';
import { isStudied, useSettings } from '@/shared/config';
import { pages, useTranslation } from '@/shared/i18n';
import PageHead from '@/shared/ui/PageHead';

import { dailyReview } from '../model/dailyReview';
import { useToday } from '../model/useToday';
import styles from './Home.module.css';
import HomeworkCard from './HomeworkCard';
import LessonSummary from './LessonSummary';
import PrepareCard from './PrepareCard';

const ROUND = 10;
const FORMS = 2;

type HomeProps = {
  bank: Bank;
  lessons: Lesson[];
  hasClaude: boolean;
  docId: string;
  docText: string;
  canWrite: boolean;
};

const Home: FC<HomeProps> = ({ bank, lessons, hasClaude, docId, docText, canWrite }) => {
  const { t } = useTranslation(pages);
  const progress = useProgress();
  const { dailyGoal } = useSettings();

  const day = useToday();
  const review = useMemo(() => dailyReview(bank.words, progress, day), [bank.words, progress, day]);

  const learned = bank.words.filter((word) => isLearned(wordStatOf(progress, word))).length;
  const hard = Object.values(progress.words).filter(
    (stat) => stat.hard && isStudied(stat.language)
  ).length;
  const { today, streak } = dailyStats(progress);
  const homework = findHomework(lessons);
  const newest = lessons[lessons.length - 1];

  const make = () => {
    const forms = pickForms(bank.verbs, progress, FORMS);

    return buildQuiz(review.choose(ROUND - forms.length), bank.words, forms);
  };

  return (
    <>
      <PageHead guide="home" title={t('homeTitle')}>
        {bank.words.length ? (
          <>
            {t('homeLearned', { learned, count: bank.words.length })}
            {hard > 0 && t('homeOnMyWords', { hard })}
            {t('homeIntro')}
          </>
        ) : null}
      </PageHead>
      {bank.words.length > 0 && (
        <div className={styles.daily} role="status">
          <span className={styles.streak}>
            {streak > 0 ? t('streak', { count: streak }) : t('startStreak')}
          </span>
          <span>{t('reviewDue', { count: review.dueCount })}</span>
          <span className={styles.goal}>
            <span className={styles['goal-bar']} aria-hidden="true">
              <span style={{ width: `${Math.min(today / dailyGoal, 1) * 100}%` }} />
            </span>
            {today >= dailyGoal
              ? t('goalDone', { count: today })
              : t('goalProgress', { count: today, goal: dailyGoal })}
          </span>
        </div>
      )}
      {newest && (
        <PrepareCard
          key={'prepare' + newest.key}
          lesson={newest}
          docText={docText}
          bank={bank}
          hasClaude={hasClaude}
          docId={docId}
        />
      )}
      {newest && (
        <LessonSummary
          key={'summary' + newest.key}
          lesson={newest}
          bank={bank}
          hasClaude={hasClaude}
          docId={docId}
        />
      )}
      {homework && (
        // the summary and the homework are often of the same lesson: their keys must differ
        <HomeworkCard
          key={homeworkKey(docId, homework.lesson.key)}
          homework={homework}
          lessons={lessons}
          bank={bank}
          hasClaude={hasClaude}
          docId={docId}
          docText={docText}
          canWrite={canWrite}
        />
      )}
      <BankNote bank={bank} />
      {bank.words.length ? (
        <WordQuiz key={docId} title={t('dailyExercises')} make={make} speakAtOnce={false} />
      ) : (
        !bank.pending && <p className="empty">{t('noWordsYet')}</p>
      )}
    </>
  );
};

export default Home;
