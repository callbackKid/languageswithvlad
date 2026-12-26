import { type FC, Suspense } from 'react';

import { type Bank, type Lesson } from '@/entities/lesson';
import { type DocTarget } from '@/features/add-to-doc';
import { Home } from '@/pages/home';
import { type BoardServer } from '@/shared/api';
import { type Section, NEEDS_LESSONS } from '@/shared/config';
import { app, useTranslation } from '@/shared/i18n';
import { Note, Spinner } from '@/shared/ui/controls';
import PageHead from '@/shared/ui/PageHead';

import ErrorBoundary from './ErrorBoundary';
import {
  Discuss,
  EverydayFrench,
  Games,
  LessonDocument,
  LessonMode,
  Lessons,
  LevelTest,
  Mistakes,
  MyWords,
  News,
  PageLoading,
  PhoneticsPage,
  PhotoSection,
  Reader,
  Settings,
  Stats,
  Tutorial,
  VerbsPage,
} from './lazyPages';
import { type CachedDocument, type SyncStatus } from './model/useDocumentSync';

type AppContentProps = {
  section: Section;
  doc: CachedDocument | null;
  docId: string;
  docUrl: string;
  isNotionDoc: boolean;
  docTarget: DocTarget;
  sync: SyncStatus;
  lessons: Lesson[];
  lesson: Lesson | null;
  missedLesson: string | null;
  missedPath: string | null;
  bank: Bank;
  hasClaude: boolean;
  zoomReady: boolean;
  jitsiAppId: string | null;
  boardServer: BoardServer | null;
  onChangeDoc: () => void;
  onNewsSeen: () => void;
};

const AppContent: FC<AppContentProps> = ({
  section,
  doc,
  docId,
  docUrl,
  isNotionDoc,
  docTarget,
  sync,
  lessons,
  lesson,
  missedLesson,
  missedPath,
  bank,
  hasClaude,
  zoomReady,
  jitsiAppId,
  boardServer,
  onChangeDoc,
  onNewsSeen,
}) => {
  const { t, rich } = useTranslation(app);

  // pages about the lessons have nothing to show until the document has one
  const waitingForLessons = !lessons.length && NEEDS_LESSONS.includes(section);
  const example = (text: string) => <span className="example">{text}</span>;

  return (
    <div className="shell-content">
      {waitingForLessons ? (
        <main className="page">
          <PageHead title={t(`section.${section}`)} />
          <p className="empty" role="status">
            {(() => {
              if (sync.state === 'loading') {
                return (
                  <>
                    <Spinner /> {t('readingDocument')}
                  </>
                );
              }

              if (sync.state === 'error' && !doc) {
                return sync.message;
              }

              return rich(
                'noLessons',
                {},
                {
                  leçon: example('14.10.2026 1 Leçon'),
                  lesson: example('14.10.2026 1 Lesson'),
                  lektion: example('14.10.2026 1 Lektion'),
                }
              );
            })()}
          </p>
        </main>
      ) : (
        <ErrorBoundary key={section}>
          {section === 'document' && (
            <Suspense fallback={<PageLoading standalone title={t('section.document')} />}>
              <LessonDocument url={docUrl} isNotion={isNotionDoc} />
            </Suspense>
          )}
          {section === 'call' && (
            <main className="page wide">
              <Suspense fallback={<PageLoading title={t('section.call')} />}>
                <LessonMode
                  docText={doc?.text ?? ''}
                  docId={docId}
                  bank={bank}
                  lessons={lessons}
                  target={docTarget}
                  zoomReady={zoomReady}
                  jitsiAppId={jitsiAppId}
                  boardServer={boardServer}
                  hasClaude={hasClaude}
                />
              </Suspense>
            </main>
          )}
          {(section === 'lessons' || section === 'practice') && (
            <Suspense fallback={<PageLoading standalone title={t(`section.${section}`)} />}>
              <Lessons
                tab={section}
                lessons={lessons}
                lesson={lesson}
                missedLesson={missedLesson}
                bank={bank}
                docId={docId}
                hasClaude={hasClaude}
                canWrite={!!docTarget.docWriter}
              />
            </Suspense>
          )}
          {section !== 'document' &&
            section !== 'call' &&
            section !== 'lessons' &&
            section !== 'practice' && (
              <main
                className={
                  section === 'mine' ||
                  section === 'everyday-french' ||
                  section === 'verbs' ||
                  section === 'phonetics'
                    ? 'page wide'
                    : 'page'
                }
              >
                {section === 'home' && missedPath && (
                  <Note tone="info" role="status">
                    <p>{t('unknownAddress', { path: missedPath })}</p>
                  </Note>
                )}
                {section === 'home' && (
                  <Home
                    bank={bank}
                    lessons={lessons}
                    hasClaude={hasClaude}
                    docId={docId}
                    docText={doc?.text ?? ''}
                    canWrite={!!docTarget.docWriter}
                  />
                )}
                {section === 'everyday-french' && (
                  <Suspense fallback={<PageLoading title={t('section.everyday-french')} />}>
                    <EverydayFrench />
                  </Suspense>
                )}
                {section === 'verbs' && (
                  <Suspense fallback={<PageLoading title={t('section.verbs')} />}>
                    <VerbsPage />
                  </Suspense>
                )}
                {section === 'phonetics' && (
                  <Suspense fallback={<PageLoading title={t('section.phonetics')} />}>
                    <PhoneticsPage />
                  </Suspense>
                )}
                {section === 'mine' && (
                  <Suspense fallback={<PageLoading title={t('section.mine')} />}>
                    <MyWords hasClaude={hasClaude} />
                  </Suspense>
                )}
                {section === 'mistakes' && (
                  <Suspense fallback={<PageLoading title={t('section.mistakes')} />}>
                    <Mistakes bank={bank} />
                  </Suspense>
                )}
                {section === 'games' && (
                  <Suspense fallback={<PageLoading title={t('section.games')} />}>
                    <Games bank={bank} lessons={lessons} />
                  </Suspense>
                )}
                {section === 'stats' && (
                  <Suspense fallback={<PageLoading title={t('section.stats')} />}>
                    <Stats
                      bank={bank}
                      lessons={lessons}
                      docId={docId}
                      canWrite={!!docTarget.docWriter}
                    />
                  </Suspense>
                )}
                {section === 'tutorial' && (
                  <Suspense fallback={<PageLoading title={t('section.tutorial')} />}>
                    <Tutorial />
                  </Suspense>
                )}
                {section === 'settings' && (
                  <Suspense fallback={<PageLoading title={t('section.settings')} />}>
                    <Settings
                      lessonDocument={{
                        title: doc?.title || t('lessonNotes'),
                        url: docUrl,
                        studentLink: `${window.location.origin}/?doc=${encodeURIComponent(docId)}`,
                        onChange: onChangeDoc,
                      }}
                    />
                  </Suspense>
                )}
                {section === 'discuss' && (
                  <Suspense fallback={<PageLoading title={t('section.discuss')} />}>
                    <Discuss bank={bank} hasClaude={hasClaude} />
                  </Suspense>
                )}
                {section === 'level-test' && (
                  <Suspense fallback={<PageLoading title={t('section.level-test')} />}>
                    <LevelTest />
                  </Suspense>
                )}
                {section === 'photo' && (
                  <Suspense fallback={<PageLoading title={t('section.photo')} />}>
                    <PhotoSection hasClaude={hasClaude} target={docTarget} lessons={lessons} />
                  </Suspense>
                )}
                {section === 'text' && (
                  <Suspense fallback={<PageLoading title={t('section.text')} />}>
                    <Reader hasClaude={hasClaude} />
                  </Suspense>
                )}
                {section === 'news' && (
                  <Suspense fallback={<PageLoading title={t('section.news')} />}>
                    <News onSeen={onNewsSeen} />
                  </Suspense>
                )}
              </main>
            )}
        </ErrorBoundary>
      )}
    </div>
  );
};

export default AppContent;
