import { type FC, type ReactNode, Fragment, useMemo, useState } from 'react';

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
  resolveTranslationLanguage,
  useSettings,
  useTeacher,
} from '@/shared/config';
import { common, paper, useTranslation } from '@/shared/i18n';
import { isOneOf, shownTopic } from '@/shared/lib/util';
import { Button, Note, Tab, TabList, TabPanel, Tabs } from '@/shared/ui/controls';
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

  const { isTeacher } = useTeacher();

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

  const explainIn = resolveTranslationLanguage(
    translateTo,
    uiLanguage,
    analysis?.language ?? headingLanguage
  );
  const phoneticsStorageKey = phoneticsKey(lesson.hash, explainIn);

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

  const allTabs: { id: Tab; label: string; count?: number | undefined }[] = [
    { id: 'words', label: t('words'), count: tagged?.words.length ?? 0 },
    { id: 'verbs', label: t('verbs'), count: tagged?.verbs.length ?? 0 },
    { id: 'grammar', label: t('grammar'), count: extras?.grammar.length },
    { id: 'phonetics', label: t('phonetics'), count: phoneticsCount },
    { id: 'homework', label: t('homework'), count: homework?.length },
    { id: 'book', label: t('book'), count: extras?.book.length },
    { id: 'notes', label: t('myNotes') },
    { id: 'source', label: t('original') },
  ];
  const tabItems = allTabs.filter((item) => shownTabs.includes(item.id));

  let note = null;

  if (state === 'loading') {
    note = <WaitingFact language={analysis?.language}>{t('preparing')}</WaitingFact>;
  } else if (state === 'error') {
    note = (
      <Note tone="err" role="alert">
        <p>{error}</p>
        <Button onClick={retryAnalysis}>{commonText.t('tryAgain')}</Button>
      </Note>
    );
  } else if (analysis?.local) {
    note = (
      <Note tone="info">
        <p>{t('localOnly')}</p>
      </Note>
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
        <Tabs
          value={tab}
          onChange={(next) => {
            if (isOneOf(LESSON_TABS, next)) {
              setTab(next);
            }
          }}
        >
          <TabList label={lesson.title || `${lesson.word} ${lesson.n}`}>
            {tabItems.map((item) => (
              <Tab key={item.id} id={item.id} count={item.count}>
                {item.label}
              </Tab>
            ))}
          </TabList>
          {tabItems.map((item) => (
            <TabPanel key={item.id} id={item.id} className="body">
              {item.id === tab && (
                <>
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
                  {wantsExtras &&
                    !hasClaude &&
                    !extras &&
                    !(tab === 'homework' && hasTeacherHomework) && (
                      <p className="empty">{commonText.t('needsClaude')}</p>
                    )}
                  {wantsExtras && extrasState === 'loading' && (
                    <WaitingFact language={analysis?.language}>{t('readingExtras')}</WaitingFact>
                  )}
                  {wantsExtras && extrasState === 'error' && (
                    <Note tone="err" role="alert">
                      <p>{extrasError}</p>
                      <Button onClick={refreshExtras}>{commonText.t('tryAgain')}</Button>
                    </Note>
                  )}
                  {tab === 'grammar' && extras && <GrammarTab key={extrasKey} extras={extras} />}
                  {tab === 'phonetics' && (
                    <PhoneticsTab
                      key={phoneticsStorageKey}
                      body={lesson.body}
                      storageKey={phoneticsStorageKey}
                      explainIn={explainIn}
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
                  {tab === 'homework' &&
                    isTeacher &&
                    hasClaude &&
                    docWriter !== undefined &&
                    tagged && (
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
                </>
              )}
            </TabPanel>
          ))}
        </Tabs>
      </section>
    </>
  );
};

export default LessonView;
