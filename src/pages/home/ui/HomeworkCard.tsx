import { type FC, lazy, Suspense, useEffect, useRef, useState } from 'react';

import {
  type Homework,
  type HomeworkItem,
  homeworkAction,
  homeworkKey,
  isTaskDone,
  loadDone,
  sameTask,
  saveDone,
  useHomeworkDone,
} from '@/entities/homework';
import {
  type Bank,
  type Lesson,
  languageOfLesson,
  parseNextLesson,
  readLessonLanguage,
} from '@/entities/lesson';
import { SendToTeacher } from '@/features/send-to-teacher';
import { isVerbLanguage, lessonPath } from '@/shared/config';
import { homework as homeworkText, useTranslation } from '@/shared/i18n';
import { daysBetween } from '@/shared/lib/dates';
import { followLink, hrefFor } from '@/shared/lib/router';
import { Button, Input, Spinner } from '@/shared/ui/controls';

import styles from './HomeworkCard.module.css';

const HomeworkExercise = lazy(() =>
  import('@/widgets/homework-exercise').then(({ HomeworkExercise }) => ({
    default: HomeworkExercise,
  }))
);

type DueLineProps = {
  docText: string;
};

// "Next lesson in 2 days", read from the document's "le cours prochain:" line.
const DueLine: FC<DueLineProps> = ({ docText }) => {
  const { t } = useTranslation(homeworkText);
  const next = parseNextLesson(docText);
  if (next == null || next === 'unconfirmed' || next.state !== 'upcoming') {
    return null;
  }
  const days = daysBetween(new Date(), next.start);
  let label: string;
  if (days <= 0) {
    label = t('dueToday');
  } else if (days === 1) {
    label = t('dueTomorrow');
  } else {
    label = t('dueIn', { count: days });
  }
  return <span className={styles['homework-due']}>{label}</span>;
};

type HomeworkCardProps = {
  homework: Homework;
  lessons: Lesson[];
  bank: Bank;
  hasClaude: boolean;
  docId: string;
  docText: string;
  canWrite: boolean;
};

const HomeworkCard: FC<HomeworkCardProps> = ({
  homework,
  lessons,
  bank,
  hasClaude,
  docId,
  docText,
  canWrite,
}) => {
  const { t } = useTranslation(homeworkText);
  const storageKey = homeworkKey(docId, homework.lesson.key);
  // read on every render: the store re-renders this card whenever ticks are saved anywhere
  useHomeworkDone();
  const done = loadDone(storageKey);
  const [open, setOpen] = useState<HomeworkItem | null>(null);
  const exerciseRef = useRef<HTMLDivElement>(null);
  // another lesson's homework (after a sync) closes the open exercise
  useEffect(() => {
    setOpen(null);
  }, [storageKey]);
  useEffect(() => {
    if (!open) {
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    exerciseRef.current?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'nearest',
    });
  }, [open]);

  // read from the device, not from state: an exercise that finishes calls this from an older render
  const mark = (task: string, value: boolean) => {
    const saved = loadDone(storageKey);
    if (isTaskDone(saved, task) === value) {
      return;
    }
    saveDone(storageKey, value ? [...saved, task] : saved.filter((item) => !sameTask(item, task)));
  };
  // a verbs task conjugates in a language with verb tables (all but English); otherwise it opens the lesson
  const lessonLanguage =
    readLessonLanguage(homework.lesson.hash) ?? languageOfLesson(homework.lesson);
  const hasVerbs = isVerbLanguage(lessonLanguage);

  const doneCount = homework.items.filter((item) => isTaskDone(done, item.text)).length;
  const path = lessonPath(homework.lesson.key);
  return (
    <section className={styles['homework-card']}>
      <div className={styles['homework-head']}>
        <h2>{t('title', { n: homework.lesson.n })}</h2>
        <DueLine docText={docText} />
        <span className={styles['homework-progress']}>
          {t('progress', { done: doneCount, total: homework.items.length })}
        </span>
      </div>
      <p className="hint">{t('hint')}</p>
      <ul className="homework homework-actions">
        {homework.items.map((item) => {
          const actionKey = homeworkAction(item, { hasClaude, hasVerbs });
          const isOpen = open?.text === item.text;
          return (
            <li key={item.text} className={isTaskDone(done, item.text) ? 'done' : undefined}>
              <label>
                <Input
                  type="checkbox"
                  checked={isTaskDone(done, item.text)}
                  onChange={(event) => mark(item.text, event.target.checked)}
                />
                <span lang={lessonLanguage}>{item.text}</span>
              </label>
              {actionKey ? (
                <Button
                  variant={isOpen ? 'primary' : undefined}
                  aria-pressed={isOpen}
                  onClick={() => setOpen(isOpen ? null : item)}
                >
                  {t(actionKey)}
                </Button>
              ) : (
                <a
                  className="open-link"
                  href={hrefFor(path)}
                  onClick={(event) => followLink(event, path)}
                >
                  {t('openLesson')} →
                </a>
              )}
            </li>
          );
        })}
      </ul>
      {open && (
        <div className="homework-exercise" ref={exerciseRef}>
          <Suspense
            fallback={
              <p className="hint" role="status">
                <Spinner />
              </p>
            }
          >
            <HomeworkExercise
              key={open.text}
              item={open}
              lesson={homework.lesson}
              lessons={lessons}
              bank={bank}
              language={lessonLanguage}
              docId={docId}
              hasClaude={hasClaude}
              onClose={() => setOpen(null)}
              onDone={() => mark(open.text, true)}
            />
          </Suspense>
        </div>
      )}
      <SendToTeacher lessons={lessons} docId={docId} canWrite={canWrite} />
    </section>
  );
};

export default HomeworkCard;
