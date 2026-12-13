import { type FC, type ReactNode, useEffect, useRef, useState } from 'react';

import {
  type HomeworkItem,
  homeworkAction,
  isTaskDone,
  loadDone,
  readItem,
  sameTask,
  saveDone,
  useHomeworkDone,
} from '@/entities/homework';
import {
  type GrammarRule,
  type HomeworkTask,
  type LessonExtras,
  GrammarRuleBox,
} from '@/entities/lesson';
import { GapRound } from '@/features/gap-fill';
import { BookImport } from '@/features/import-book';
import { api } from '@/shared/api';
import { type Language, getSettings, isVerbLanguage } from '@/shared/config';
import { getUiLanguage, homework as homeworkText, paper, useTranslation } from '@/shared/i18n';
import { Button, Input } from '@/shared/ui/controls';

import styles from './LessonExtrasTabs.module.css';

type GrammarTabProps = {
  extras: LessonExtras;
};

/* The lesson's Grammar, Homework and Book exercises tabs. What they show comes from one reading
   of the lesson by Claude (LessonView keeps it), explained in the interface language. */

export const GrammarTab: FC<GrammarTabProps> = ({ extras }) => {
  const { t } = useTranslation(paper);
  const [practising, setPractising] = useState<GrammarRule | null>(null);
  const [round, setRound] = useState(0);
  const language = extras.language;

  if (practising) {
    return (
      <GapRound
        key={round}
        title={t('practiceTitle', { rule: practising.title })}
        language={language}
        waiting={t('writingPractice')}
        load={() =>
          api.grammarPractice({
            language,
            level: getSettings().levels[language],
            title: practising.title,
            summary: practising.summary,
            explainIn: getUiLanguage(),
          })
        }
        onClose={() => setPractising(null)}
        onRestart={() => setRound((previous) => previous + 1)}
      />
    );
  }
  if (!extras.grammar.length) {
    return <p className="empty">{t('noGrammar')}</p>;
  }
  return (
    <div className="grammar-rules">
      {extras.grammar.map((rule, index) => (
        <GrammarRuleBox
          key={rule.title}
          rule={rule}
          language={language}
          label={<span lang={language}>{rule.title}</span>}
          // right under the lesson's title
          level={2}
          open={index === 0}
        >
          <div className="row-actions">
            <Button
              variant="primary"
              onClick={() => {
                setPractising(rule);
                setRound((previous) => previous + 1);
              }}
            >
              {t('practiseRule')}
            </Button>
          </div>
        </GrammarRuleBox>
      ))}
    </div>
  );
};

type HomeworkTabProps = {
  tasks: HomeworkTask[];
  storageKey: string;
  language: Language;
  hasClaude: boolean;
  renderExercise?: (props: {
    item: HomeworkItem;
    onClose: () => void;
    onDone: () => void;
  }) => ReactNode;
};

export const HomeworkTab: FC<HomeworkTabProps> = ({
  tasks,
  storageKey,
  language,
  hasClaude,
  renderExercise,
}) => {
  const { t } = useTranslation(paper);
  const hwText = useTranslation(homeworkText);
  // the tasks done, by their text, so a task stays ticked when the lesson is edited around it;
  // read on every render, since the store re-renders the tab when ticks are saved (on Home too)
  useHomeworkDone();
  const done = loadDone(storageKey);
  const [open, setOpen] = useState<HomeworkItem | null>(null);
  const exerciseRef = useRef<HTMLDivElement>(null);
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

  if (!tasks.length) {
    return <p className="empty">{t('noHomework')}</p>;
  }
  // read from the device, not from state: an exercise that finishes calls this from an older render
  const mark = (task: string, value: boolean) => {
    const saved = loadDone(storageKey);
    if (isTaskDone(saved, task) === value) {
      return;
    }
    saveDone(storageKey, value ? [...saved, task] : saved.filter((item) => !sameTask(item, task)));
  };
  const hasVerbs = isVerbLanguage(language);
  const entries = tasks.map((task) => {
    const item = readItem(task.task);
    const actionKey = renderExercise ? homeworkAction(item, { hasClaude, hasVerbs }) : null;
    return { task, item, actionKey };
  });
  const hasExercises = entries.some((entry) => entry.actionKey !== null);
  const doneCount = tasks.filter((task) => isTaskDone(done, task.task)).length;
  return (
    <>
      <p className="hint">
        {hasExercises ? hwText.t('hint') : t('homeworkHint')}{' '}
        {t('homeworkProgress', { done: doneCount, total: tasks.length })}
      </p>
      <ul className={'homework' + (hasExercises ? ' homework-actions' : '')}>
        {entries.map(({ task, item, actionKey }) => {
          const isOpen = open?.text === item.text;
          return (
            <li key={task.task} className={isTaskDone(done, task.task) ? 'done' : undefined}>
              <label>
                <Input
                  type="checkbox"
                  checked={isTaskDone(done, task.task)}
                  onChange={(event) => mark(task.task, event.target.checked)}
                />
                <span>
                  <span lang={language}>{task.task}</span>
                  {task.meaning && <span className="meaning">{task.meaning}</span>}
                </span>
              </label>
              {actionKey && (
                <Button
                  variant={isOpen ? 'primary' : undefined}
                  aria-pressed={isOpen}
                  onClick={() => setOpen(isOpen ? null : item)}
                >
                  {hwText.t(actionKey)}
                </Button>
              )}
            </li>
          );
        })}
      </ul>
      {open && renderExercise && (
        <div className="homework-exercise" ref={exerciseRef}>
          {renderExercise({
            item: open,
            onClose: () => setOpen(null),
            onDone: () => mark(open.text, true),
          })}
        </div>
      )}
    </>
  );
};

type BookTabProps = {
  extras: LessonExtras | null;
  docId: string;
  lessonKey: string;
  // whether the server can write to this document; undefined: the lesson isn't in it
  docWriter: boolean | undefined;
  hasClaude: boolean;
};

export const BookTab: FC<BookTabProps> = ({ extras, docId, lessonKey, docWriter, hasClaude }) => {
  const { t } = useTranslation(paper);
  const exercises = extras?.book ?? [];
  return (
    <>
      {extras &&
        (exercises.length ? (
          <ol className={styles['book-exercises']}>
            {exercises.map((exercise, index) => (
              <li key={`${exercise.title}-${index}`} className={styles['book-exercise']}>
                <h2 lang={extras.language}>
                  {exercise.title}
                  {exercise.title && exercise.instructions && ' — '}
                  {exercise.instructions}
                </h2>
                {exercise.items.length > 0 && (
                  <ol lang={extras.language}>
                    {exercise.items.map((item, itemIndex) => (
                      <li key={itemIndex}>{item}</li>
                    ))}
                  </ol>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className="empty">{t('noBook')}</p>
        ))}
      {hasClaude && docWriter !== undefined && (
        <BookImport docId={docId} lessonKey={lessonKey} docWriter={docWriter} />
      )}
    </>
  );
};
