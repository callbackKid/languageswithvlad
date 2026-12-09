import { type FC, useState } from 'react';

import { isTaskDone, loadDone, sameTask, saveDone, useHomeworkDone } from '@/entities/homework';
import {
  type GrammarRule,
  type HomeworkTask,
  type LessonExtras,
  GrammarRuleBox,
} from '@/entities/lesson';
import { GapRound } from '@/features/gap-fill';
import { BookImport } from '@/features/import-book';
import { api } from '@/shared/api';
import { type Language, getSettings } from '@/shared/config';
import { getUiLanguage, paper, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';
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
  // Home shows these tasks too, each with its exercise: a link there
  onHome?: boolean;
};

export const HomeworkTab: FC<HomeworkTabProps> = ({
  tasks,
  storageKey,
  language,
  onHome = false,
}) => {
  const { t } = useTranslation(paper);
  // the tasks done, by their text, so a task stays ticked when the lesson is edited around it;
  // read on every render, since the store re-renders the tab when ticks are saved (on Home too)
  useHomeworkDone();
  const done = loadDone(storageKey);
  if (!tasks.length) {
    return <p className="empty">{t('noHomework')}</p>;
  }
  const toggle = (task: string) => {
    saveDone(
      storageKey,
      isTaskDone(done, task) ? done.filter((item) => !sameTask(item, task)) : [...done, task]
    );
  };
  const doneCount = tasks.filter((task) => isTaskDone(done, task.task)).length;
  return (
    <>
      <p className="hint">
        {t('homeworkHint')} {t('homeworkProgress', { done: doneCount, total: tasks.length })}
      </p>
      <ul className="homework">
        {tasks.map((task) => (
          <li key={task.task} className={isTaskDone(done, task.task) ? 'done' : undefined}>
            <label>
              <Input
                type="checkbox"
                checked={isTaskDone(done, task.task)}
                onChange={() => toggle(task.task)}
              />
              <span>
                <span lang={language}>{task.task}</span>
                {task.meaning && <span className="meaning">{task.meaning}</span>}
              </span>
            </label>
          </li>
        ))}
      </ul>
      {onHome && (
        <p>
          <a className="btn" href={hrefFor('/')} onClick={(event) => followLink(event, '/')}>
            {t('homeworkOnHome')}
          </a>
        </p>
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
