import { type FC, type ReactNode, Fragment, useEffect, useMemo, useRef, useState } from 'react';

import { type HomeworkItem, homeworkItems, homeworkKey } from '@/entities/homework';
import {
  type Analysis,
  type Lesson,
  markKeyWords,
  useRemoved,
  withoutRemoved,
} from '@/entities/lesson';
import { type Word } from '@/entities/word';
import { VerbsTab } from '@/features/conjugate-verb';
import { MakeHomework } from '@/features/make-homework';
import {
  type Language,
  type LessonTab,
  LESSON_TABS,
  isVerbLanguage,
  useSettings,
  useTeacher,
} from '@/shared/config';
import { common, paper, useTranslation } from '@/shared/i18n';
import { useTabs } from '@/shared/lib/useTabs';
import { shownTopic } from '@/shared/lib/util';
import { Button } from '@/shared/ui/controls';
import HelpLink from '@/shared/ui/HelpLink';
import WaitingFact from '@/shared/ui/WaitingFact';

import { homeworkTasks } from '../model/homeworkTasks';
import { phoneticsKey, readPhonetics } from '../model/phonetics';
import {
  type LessonAnalysisCallback,
  useLessonAnalysis,
  useLessonExtras,
} from '../model/useLessonData';
import LessonDrawings from './LessonDrawings';
import { BookTab, GrammarTab, HomeworkTab } from './LessonExtrasTabs';
import styles from './LessonView.module.css';
import Notes from './Notes';
import PhoneticsTab from './PhoneticsTab';

type Tab = LessonTab;
const EXTRA_TABS: Tab[] = ['grammar', 'homework', 'book'];

export type LessonWordsProps = {
  analysis: Analysis;
  hasClaude: boolean;
  lessonKey: string;
  onRefresh?: () => void;
};

type LessonHomeworkExerciseProps = {
  item: HomeworkItem;
  language: Language;
  words: Word[];
  onClose: () => void;
  onDone: () => void;
};

type LessonViewProps = {
  lesson: Lesson;
  docId: string;
  hasClaude: boolean;
  docWriter?: boolean;
  onAnalysis?: LessonAnalysisCallback;
  // Provided by the page because FSD forbids one widget (lesson-view) from importing another (word-list / homework-exercise).
  renderWords: (props: LessonWordsProps) => ReactNode;
  renderHomeworkExercise?: (props: LessonHomeworkExerciseProps) => ReactNode;
};

const LessonView: FC<LessonViewProps> = ({
  lesson,
  docId,
  hasClaude,
  docWriter,
  onAnalysis,
  renderWords,
  renderHomeworkExercise,
}) => {
  const { t, locale, language: uiLanguage } = useTranslation(paper);
  const commonText = useTranslation(common);
  const { hiddenTabs, translateTo } = useSettings();
  const shownTabs = LESSON_TABS.filter((id) => !hiddenTabs.includes(id));
  const [chosenTab, setTab] = useState<Tab>('words');
  const tab = shownTabs.includes(chosenTab) ? chosenTab : (shownTabs[0] ?? 'words');
  const { tabListProps, tabProps, panelProps } = useTabs(tab);
  const { isTeacher } = useTeacher();

  const tabList = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const list = tabList.current;
    const open = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!list || !open) {
      return;
    }
    const box = list.getBoundingClientRect();
    const own = open.getBoundingClientRect();
    if (own.left < box.left || own.right > box.right) {
      list.scrollLeft += own.left - box.left - (box.width - own.width) / 2;
    }
  }, [tab]);

  const {
    analysis,
    state,
    error,
    headingLanguage,
    refresh: refreshAnalysis,
    retry: retryAnalysis,
  } = useLessonAnalysis({ lesson, hasClaude, translateTo, uiLanguage, onAnalysis });

  const wantsExtras = EXTRA_TABS.includes(tab);
  const {
    extrasKey,
    extras,
    state: extrasState,
    error: extrasError,
    refresh: refreshExtras,
  } = useLessonExtras({ lesson, wantsExtras, hasClaude, uiLanguage });

  const homeworkStorageKey = homeworkKey(docId, lesson.key);
  const homework = homeworkTasks(lesson.body, extras?.homework ?? null);
  const hasTeacherHomework = homeworkItems(lesson.body).length > 0;

  const phoneticsStorageKey = phoneticsKey(lesson.hash, uiLanguage);
  const [phoneticsFound, setPhoneticsFound] = useState<{ key: string; count: number } | null>(null);
  const phoneticsCount =
    phoneticsFound?.key === phoneticsStorageKey
      ? phoneticsFound.count
      : readPhonetics(phoneticsStorageKey)?.topics.length;

  const removed = useRemoved();
  const tagged = useMemo(() => {
    if (!analysis) {
      return null;
    }
    const kept = withoutRemoved(analysis, lesson.key, removed);
    return {
      ...kept,
      words: markKeyWords(kept.words, lesson.body).map((word) => ({
        ...word,
        lesson: lesson.key,
        language: analysis.language,
      })),
      verbs: kept.verbs.map((verb) => ({
        ...verb,
        lesson: lesson.key,
        language: analysis.language,
      })),
    };
  }, [analysis, lesson.key, lesson.body, removed]);

  const tabButton = (id: Tab, label: string, count?: number) =>
    shownTabs.includes(id) && (
      <Button variant="unstyled" className="tab" {...tabProps(id)} onClick={() => setTab(id)}>
        {label}
        {count !== undefined && <span className="count">{count}</span>}
      </Button>
    );

  let note = null;
  if (state === 'loading') {
    note = <WaitingFact language={analysis?.language}>{t('preparing')}</WaitingFact>;
  } else if (state === 'error') {
    note = (
      <div className="note err" role="alert">
        <p>{error}</p>
        <Button onClick={retryAnalysis}>{commonText.t('tryAgain')}</Button>
      </div>
    );
  } else if (analysis?.local) {
    note = (
      <div className="note info">
        <p>{t('localOnly')}</p>
      </div>
    );
  }

  return (
    <>
      <section className={styles.sheet}>
        <div className="title-row">
          <h1>{lesson.title || `${lesson.word} ${lesson.n}`}</h1>
          <HelpLink guide={tab === 'verbs' ? 'verbs' : 'lessons'} />
        </div>
        <p className="date">
          {new Intl.DateTimeFormat(locale, {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          }).format(lesson.date)}
        </p>
        {analysis && shownTopic(analysis.topic, uiLanguage) && (
          <p className="topic">{analysis.topic}</p>
        )}
      </section>
      <section className="panel">
        <div
          className="tabs"
          {...tabListProps}
          aria-label={lesson.title || `${lesson.word} ${lesson.n}`}
          ref={tabList}
        >
          {tabButton('words', t('words'), tagged?.words.length ?? 0)}
          {tabButton('verbs', t('verbs'), tagged?.verbs.length ?? 0)}
          {tabButton('grammar', t('grammar'), extras?.grammar.length)}
          {tabButton('phonetics', t('phonetics'), phoneticsCount)}
          {tabButton('homework', t('homework'), homework?.length)}
          {tabButton('book', t('book'), extras?.book.length)}
          {tabButton('notes', t('myNotes'))}
          {tabButton('source', t('original'))}
        </div>
        {shownTabs.map((id) => id !== tab && <div key={id} {...panelProps(id)} />)}
        <div key={tab} className="body" {...panelProps(tab)}>
          {(tab === 'words' || tab === 'verbs') && note}
          {tab === 'words' && tagged && (
            <Fragment key={lesson.hash + (tagged.local ? 'l' : 'c')}>
              {renderWords({
                analysis: tagged,
                hasClaude: hasClaude && !tagged.local,
                lessonKey: lesson.key,
                ...(hasClaude &&
                  state === 'ready' &&
                  !tagged.local && {
                    onRefresh: refreshAnalysis,
                  }),
              })}
            </Fragment>
          )}
          {tab === 'verbs' && analysis && !isVerbLanguage(analysis.language) && (
            <p className="empty">{t('noEnglishVerbTables')}</p>
          )}
          {tab === 'verbs' && tagged && isVerbLanguage(tagged.language) && (
            <VerbsTab
              key={lesson.hash}
              verbs={tagged.verbs}
              lessonKey={lesson.key}
              hasClaude={hasClaude && !tagged.local}
              waiting={state === 'loading'}
            />
          )}
          {/* Teacher homework tasks show without Claude; only their explanations require it. */}
          {wantsExtras && !hasClaude && !extras && !(tab === 'homework' && hasTeacherHomework) && (
            <p className="empty">{commonText.t('needsClaude')}</p>
          )}
          {wantsExtras && extrasState === 'loading' && (
            <WaitingFact language={analysis?.language}>{t('readingExtras')}</WaitingFact>
          )}
          {wantsExtras && extrasState === 'error' && (
            <div className="note err" role="alert">
              <p>{extrasError}</p>
              <Button onClick={refreshExtras}>{commonText.t('tryAgain')}</Button>
            </div>
          )}
          {tab === 'grammar' && extras && <GrammarTab key={extrasKey} extras={extras} />}
          {tab === 'phonetics' && (
            <PhoneticsTab
              key={phoneticsStorageKey}
              body={lesson.body}
              storageKey={phoneticsStorageKey}
              language={analysis?.language ?? headingLanguage}
              hasClaude={hasClaude}
              onRead={(count) => setPhoneticsFound({ key: phoneticsStorageKey, count })}
            />
          )}
          {tab === 'homework' && homework && (
            <HomeworkTab
              key={homeworkStorageKey}
              tasks={homework}
              storageKey={homeworkStorageKey}
              language={extras?.language ?? analysis?.language ?? headingLanguage}
              hasClaude={hasClaude}
              renderExercise={
                renderHomeworkExercise
                  ? (props) =>
                      renderHomeworkExercise({
                        ...props,
                        language: extras?.language ?? analysis?.language ?? headingLanguage,
                        words: tagged?.words ?? [],
                      })
                  : undefined
              }
            />
          )}
          {tab === 'homework' && isTeacher && hasClaude && docWriter !== undefined && tagged && (
            <MakeHomework
              lesson={lesson}
              words={tagged.words}
              language={tagged.language}
              docId={docId}
              docWriter={docWriter}
              hasClaude={hasClaude}
            />
          )}
          {tab === 'book' && extrasState !== 'loading' && (
            <BookTab
              extras={extras}
              docId={docId}
              lessonKey={lesson.key}
              docWriter={docWriter}
              hasClaude={hasClaude}
            />
          )}
          {wantsExtras && extras && hasClaude && (
            <p className={`row-actions ${styles['extras-refresh']}`}>
              <Button variant="ghost" onClick={refreshExtras}>
                {t('readAgain')}
              </Button>
            </p>
          )}
          {tab === 'notes' && (
            <>
              <Notes
                key={`notes:${docId}:${lesson.key}`}
                storageKey={`notes:${docId}:${lesson.key}`}
              />
              <LessonDrawings docId={docId} date={lesson.date} />
            </>
          )}
          {tab === 'source' && <pre className={styles.source}>{lesson.body}</pre>}
        </div>
      </section>
    </>
  );
};

export default LessonView;
