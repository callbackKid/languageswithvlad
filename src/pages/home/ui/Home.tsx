import { findHomework } from '@/entities/homework';
import {
  type Bank,
  BankNote,
  buildQuiz,
  type Lesson,
  pickForms,
  pickWords,
} from '@/entities/lesson';
import { dailyStats, getProgress, isLearned, useProgress, wordKey } from '@/entities/word';
import { WordQuiz } from '@/features/quiz';
import { isStudied, useSettings } from '@/shared/config';
import { pages, useTranslation } from '@/shared/i18n';
import PageHead from '@/shared/ui/PageHead';

import { CrosswordWidget, getCachedCrossword } from './Crossword';
import styles from './Home.module.css';
import HomeworkCard from './HomeworkCard';
import LessonSummary from './LessonSummary';
import PrepareCard from './PrepareCard';

const ROUND = 10;
const FORMS = 2;

// The landing page: a round of random questions from every lesson, weighted towards what the student doesn't know yet.
const Home = ({
  bank,
  lessons,
  hasClaude,
  docId,
  docText,
  canWrite,
}: {
  bank: Bank;
  lessons: Lesson[];
  hasClaude: boolean;
  docId: string;
  docText: string;
  canWrite: boolean;
}) => {
  const { t } = useTranslation(pages);
  const progress = useProgress();
  const { dailyGoal } = useSettings();
  const learned = bank.words.filter((word) => isLearned(progress.words[wordKey(word.fr)])).length;
  const hard = Object.values(progress.words).filter(
    (stat) => stat.hard && isStudied(stat.language)
  ).length;
  const { today, streak } = dailyStats(progress);
  const homework = findHomework(lessons);
  const newest = lessons[lessons.length - 1];

  // Get words from newest and previous lesson for crossword
  const crosswordWords = newest
    ? [
        ...bank.words.filter((word) => word.lesson === newest.key),
        ...(lessons[lessons.length - 2]
          ? bank.words.filter((word) => word.lesson === lessons[lessons.length - 2]?.key)
          : []),
      ]
    : [];
  const crosswordGrid =
    newest && crosswordWords.length > 0 ? getCachedCrossword(newest.key, crosswordWords) : null;

  const make = () => {
    const currentProgress = getProgress();
    const forms = pickForms(bank.verbs, currentProgress, FORMS);
    return buildQuiz(
      pickWords(bank.words, currentProgress, ROUND - forms.length),
      bank.words,
      forms
    );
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
      {crosswordGrid && crosswordGrid.grid.length > 0 && <CrosswordWidget grid={crosswordGrid} />}
      {homework && (
        // the summary and the homework are often of the same lesson: their keys must differ
        <HomeworkCard
          key={'homework' + homework.lesson.key}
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
        <WordQuiz title={t('randomExercises')} make={make} speakAtOnce={false} />
      ) : (
        !bank.pending && <p className="empty">{t('noWordsYet')}</p>
      )}
    </>
  );
};

export default Home;
