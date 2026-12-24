import {
  ChevronDown,
  ChevronsLeft,
  ChevronsRight,
  ChevronUp,
  Columns3,
  Download,
} from 'lucide-react';
import { type FC, useEffect, useRef, useState } from 'react';

import { homeworkKey, homeworkLeft, loadDone, useHomeworkDone } from '@/entities/homework';
import { type Bank, type Lesson } from '@/entities/lesson';
import { lessonPath } from '@/shared/config';
import { app, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';
import { IconButton, Note } from '@/shared/ui/controls';
import { HomeworkExercise } from '@/widgets/homework-exercise';
import { LessonView } from '@/widgets/lesson-view';
import { WordsTab } from '@/widgets/word-list';

import { lessonsText } from '../i18n/lessons';
import {
  type LessonListView,
  readListOpen,
  readListView,
  saveListOpen,
  saveListView,
} from '../model/listLayout';
import styles from './Lessons.module.css';
import Practice from './Practice';

type FoldIconProps = {
  view: LessonListView;
  isOpen: boolean;
};

const FoldIcon: FC<FoldIconProps> = ({ view, isOpen }) => {
  if (view === 'row') {
    return isOpen ? (
      <ChevronUp size={16} aria-hidden="true" />
    ) : (
      <ChevronDown size={16} aria-hidden="true" />
    );
  }

  return isOpen ? (
    <ChevronsLeft size={16} aria-hidden="true" />
  ) : (
    <ChevronsRight size={16} aria-hidden="true" />
  );
};

type LessonsProps = {
  tab: 'lessons' | 'practice';
  lessons: Lesson[];
  // the lesson in the address, or the newest one
  lesson: Lesson | null;
  // a lesson key from the address that wasn't in this document, shown once above the fallback
  missedLesson?: string | null;
  bank: Bank;
  docId: string;
  hasClaude: boolean;
  canWrite: boolean;
};

const Lessons: FC<LessonsProps> = ({
  tab,
  lessons,
  lesson,
  missedLesson,
  bank,
  docId,
  hasClaude,
  canWrite,
}) => {
  const { t, locale } = useTranslation(app);

  const shortDateFormat = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' });

  const listText = useTranslation(lessonsText);

  const downloadedLabel = listText.t('downloaded');

  const [listView, setListView] = useState<LessonListView>(readListView);
  const [isListOpen, setListOpen] = useState(readListOpen);

  const currentLessonKey = lesson?.key ?? null;
  const downloaded = new Set(bank.lessons.filter((info) => info.ready).map((info) => info.key));

  // re-renders the list when a task is ticked, so a badge counts down or goes at once
  useHomeworkDone();

  const homeworkBadge = (listed: Lesson): { left: number; label: string } | null => {
    if (!downloaded.has(listed.key)) {
      return null;
    }

    const homework = homeworkLeft(listed.body, loadDone(homeworkKey(docId, listed.key)));

    if (!homework || homework.left === 0) {
      return null;
    }

    const label = listText.t('homeworkLeft', { count: homework.left, total: homework.total });

    return { left: homework.left, label };
  };

  // The lesson list runs oldest to newest; the open lesson (usually the newest) is scrolled into
  // view, along the row on a phone and down the column on a computer, without moving the page.
  const lessonList = useRef<HTMLElement>(null);
  useEffect(() => {
    const list = lessonList.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="page"]');

    if (!list || !link) {
      return;
    }

    const box = list.getBoundingClientRect();
    const own = link.getBoundingClientRect();
    list.scrollLeft += own.left - box.left - (box.width - own.width) / 2;
    list.scrollTop += own.top - box.top - (box.height - own.height) / 2;
    // again when lessons finish downloading: their ⤓ and homework badges widen the rows
  }, [currentLessonKey, tab, lessons.length, listView, isListOpen, downloaded.size]);

  const toggleView = () => {
    const view = listView === 'row' ? 'column' : 'row';
    setListView(view);
    saveListView(view);
  };

  const toggleList = () => {
    const open = !isListOpen;
    setListOpen(open);
    saveListOpen(open);
  };

  const isRow = listView === 'row';
  const foldLabel = listText.t(isListOpen ? 'hideList' : 'showList');

  return (
    <div className={styles.history}>
      <nav className={`tabs ${styles['history-tabs']}`} aria-label={t('section.lessons')}>
        {(['lessons', 'practice'] as const).map((tabSection) => {
          const tabPath = tabSection === 'lessons' ? '/lessons' : '/all-lessons';

          return (
            <a
              key={tabSection}
              className="tab"
              href={hrefFor(tabPath)}
              aria-current={tab === tabSection ? 'page' : undefined}
              onClick={(event) => followLink(event, tabPath)}
            >
              {tabSection === 'lessons' ? t('lessonsLabel') : t('section.practice')}
            </a>
          );
        })}
      </nav>
      {tab === 'practice' ? (
        <main className={styles['history-practice']}>
          <Practice bank={bank} hasClaude={hasClaude} />
        </main>
      ) : (
        <div
          className={
            styles.layout +
            (isRow ? ` ${styles['lessons-as-row']}` : '') +
            (isListOpen ? '' : ` ${styles['lessons-folded']}`)
          }
        >
          <div className={styles['lessons-panel']}>
            <div className={styles['lessons-controls']}>
              <IconButton aria-pressed={isRow} label={listText.t('listAsRow')} onClick={toggleView}>
                <Columns3 size={16} aria-hidden="true" />
              </IconButton>
              <IconButton
                aria-expanded={isListOpen}
                aria-controls="lesson-list"
                label={foldLabel}
                onClick={toggleList}
              >
                <FoldIcon view={listView} isOpen={isListOpen} />
              </IconButton>
            </div>
            <nav
              id="lesson-list"
              className={styles.lessons}
              aria-label={t('lessonsLabel')}
              ref={lessonList}
            >
              {lessons.map((listedLesson) => {
                const badge = homeworkBadge(listedLesson);

                return (
                  <a
                    key={listedLesson.key}
                    className={styles['lesson-link']}
                    href={hrefFor(lessonPath(listedLesson.key))}
                    aria-current={listedLesson.key === currentLessonKey ? 'page' : undefined}
                    onClick={(event) => followLink(event, lessonPath(listedLesson.key))}
                  >
                    <span className={styles.n}>{listedLesson.n}</span>
                    <span className={styles.d}>{shortDateFormat.format(listedLesson.date)}</span>
                    {badge && (
                      <span
                        className={styles['lesson-homework-left']}
                        role="img"
                        aria-label={badge.label}
                        data-tooltip={badge.label}
                      >
                        {badge.left}
                      </span>
                    )}
                    {downloaded.has(listedLesson.key) && (
                      <span
                        className={styles['lesson-downloaded']}
                        role="img"
                        aria-label={downloadedLabel}
                        data-tooltip={downloadedLabel}
                      >
                        <Download size={14} aria-hidden="true" />
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>
          </div>
          <main>
            {missedLesson && (
              <Note tone="info" role="status">
                <p>{t('lessonNotFound', { key: missedLesson })}</p>
              </Note>
            )}
            {lesson && (
              <LessonView
                key={`${docId}:${lesson.key}`}
                lesson={lesson}
                docId={docId}
                hasClaude={hasClaude}
                docWriter={canWrite}
                onAnalysis={bank.put}
                renderWords={(props) => <WordsTab grouped {...props} />}
                renderHomeworkExercise={({ item, language, onClose, onDone }) => (
                  <HomeworkExercise
                    key={item.text}
                    item={item}
                    lesson={lesson}
                    lessons={lessons}
                    bank={bank}
                    language={language}
                    docId={docId}
                    hasClaude={hasClaude}
                    onClose={onClose}
                    onDone={onDone}
                  />
                )}
              />
            )}
          </main>
        </div>
      )}
    </div>
  );
};

export default Lessons;
