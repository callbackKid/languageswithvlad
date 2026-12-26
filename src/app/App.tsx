import { type FC, Suspense, useEffect, useMemo, useRef, useState } from 'react';

import {
  isNotion,
  setRemovedDoc,
  sourceUrl,
  splitLessons,
  useBank,
  useLessonOn,
  useLiveSync,
} from '@/entities/lesson';
import { hasUnseenNews } from '@/entities/news';
import { setProgressDoc, useProgressValue } from '@/entities/word';
import { CodeGate } from '@/pages/code-gate';
import { Connect } from '@/pages/connect';
import { SECTIONS, isStudied, parsePath, useSettings } from '@/shared/config';
import { app, useTranslation } from '@/shared/i18n';
import { navigate, usePath, useRouteNotice } from '@/shared/lib/router';
import { stopSpeaking } from '@/shared/lib/speech';
import { load, remove, save } from '@/shared/lib/storage';
import SpeechNote from '@/shared/ui/SpeechNote';
import { WordActions } from '@/widgets/word-menu';

import AppContent from './AppContent';
import AppHeader from './AppHeader';
import AppSidebar, { onPhone } from './AppSidebar';
import ErrorBoundary from './ErrorBoundary';
import { LevelTest, PageLoading } from './lazyPages';
import { useAppHealth } from './model/useAppHealth';
import { useDocumentSync } from './model/useDocumentSync';
import TooltipLayer from './TooltipLayer';

type AppProps = {
  initialDocId: string | null;
};

const App: FC<AppProps> = ({ initialDocId }) => {
  const { t } = useTranslation(app);
  const settings = useSettings();
  const { docId, doc, sync, selectDocument, syncDocument } = useDocumentSync(initialDocId);
  const [changing, setChanging] = useState(false);
  const [unseenNews, setUnseenNews] = useState(hasUnseenNews);
  const [menuOpen, setMenuOpen] = useState(() => !onPhone() && load('menu-open') !== false);
  const path = usePath();

  const route = parsePath(path);
  const section = route?.section ?? 'home';
  // a page that is a tab of another section keeps that section's menu link current
  const menuSection = SECTIONS.find((entry) => entry.id === section)?.tabOf ?? section;
  const unknownPath = !route;

  const noticedPath = useRouteNotice('missedPath');

  let missedPath: string | null = null;

  if (unknownPath) {
    missedPath = path;
  } else if (path === '/') {
    missedPath = noticedPath;
  }

  const {
    needsCode,
    setNeedsCode,
    hasClaude,
    docWriter,
    hasFeedback,
    zoomReady,
    jitsiAppId,
    notionReady,
    boardServer,
  } = useAppHealth(section, docId);

  // a word still being read aloud stops with the page it belongs to, and when the tab is hidden
  useEffect(() => stopSpeaking(), [path]);
  useEffect(() => {
    const appTitle = 'Cahier de français';
    document.title = section === 'home' ? appTitle : `${t(`section.${section}`)} — ${appTitle}`;
  }, [section, t]);

  // Only the public landing and standalone level test should be indexed; connected student notebooks stay noindex.
  const indexable =
    !docId && !needsCode && !unknownPath && (section === 'home' || section === 'level-test');
  const headMetadata = indexable ? (
    <link
      rel="canonical"
      href={`${window.location.origin}${section === 'level-test' ? '/level-test' : '/'}`}
    />
  ) : (
    <meta name="robots" content="noindex" />
  );

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        stopSpeaking();
      }
    };

    document.addEventListener('visibilitychange', onVisibility);

    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (unknownPath) {
      navigate('/', { replace: true, state: { missedPath: path } });
    }
  }, [unknownPath, path]);

  // leaving the editor pulls in whatever was just written there
  const previousSection = useRef(section);
  useEffect(() => {
    if (previousSection.current === 'document' && section !== 'document') {
      void syncDocument();
    }

    previousSection.current = section;
  }, [section, syncDocument]);

  // something was just written into the document (a lesson from a photo)
  useEffect(() => {
    const onChanged = () => void syncDocument();
    window.addEventListener('cahier:doc-changed', onChanged);

    return () => window.removeEventListener('cahier:doc-changed', onChanged);
  }, [syncDocument]);

  // split again only when the text changed: a live sync every minute mostly brings back the same text
  const docText = doc?.text;

  const lessons = useMemo(
    () => (typeof docText === 'string' ? splitLessons(docText) : []),
    [docText]
  );
  const lessonOn = useLessonOn(docText ?? '');
  useLiveSync(lessonOn && !!docId, () => {
    void syncDocument(true);
  });
  const bank = useBank(lessons, hasClaude);
  // the same words the Words to learn page lists
  const hardCount = useProgressValue(
    ({ words }) =>
      Object.values(words).filter((stat) => stat.hard && isStudied(stat.language, settings)).length
  );

  // the lesson in the address, or the newest one when no specific lesson was requested
  const requestedLessonKey = route?.section === 'lessons' ? route.lessonKey : null;
  const matchedLesson = requestedLessonKey
    ? (lessons.find((candidate) => candidate.key === requestedLessonKey) ?? null)
    : null;
  const missingLessonKey =
    lessons.length > 0 && requestedLessonKey !== null && !matchedLesson ? requestedLessonKey : null;

  const noticedLesson = useRouteNotice('missedLesson');

  const missedLesson = missingLessonKey ?? (path === '/lessons' ? noticedLesson : null);

  useEffect(() => {
    if (missingLessonKey) {
      navigate('/lessons', { replace: true, state: { missedLesson: missingLessonKey } });
    }
  }, [missingLessonKey]);

  const lesson = matchedLesson ?? lessons[lessons.length - 1] ?? null;
  const currentLessonKey = lesson?.key ?? null;

  const connect = (id: string) => {
    setProgressDoc(id);
    setRemovedDoc(id);
    selectDocument(id);
    setChanging(false);
    const url = new URL(window.location.href);
    url.searchParams.set('doc', id);
    window.history.replaceState(null, '', url);
  };

  // Standalone /level-test link for new students without a connected document (uses zero API calls).
  if (section === 'level-test' && !docId && !changing) {
    return (
      <>
        {headMetadata}
        <ErrorBoundary key={section}>
          <Suspense fallback={<PageLoading standalone title={t('section.level-test')} />}>
            <LevelTest standalone />
          </Suspense>
        </ErrorBoundary>
        <TooltipLayer />
      </>
    );
  }

  if (needsCode) {
    return (
      <>
        {headMetadata}
        <CodeGate
          onDone={(code) => {
            save('code', code);
            setNeedsCode(false);
            // the first sync was refused for the missing code
            void syncDocument();
          }}
          onClear={() => remove('code')}
        />
      </>
    );
  }

  if (!docId || changing) {
    return (
      <>
        {headMetadata}
        <Connect
          current={docId}
          onConnect={connect}
          onCancel={docId ? () => setChanging(false) : null}
        />
      </>
    );
  }

  const notion = isNotion(docId);
  // Notion pages are written with the same integration that reads them
  let writer = docWriter;

  if (notion) {
    writer = notionReady ? 'notion' : null;
  }

  const docTarget = {
    docId,
    docWriter: writer,
    nextLessonNumber: Math.max(0, ...lessons.map((listed) => listed.n)) + 1,
  };
  const docUrl = sourceUrl(docId);

  const toggleMenu = () => {
    const open = !menuOpen;
    setMenuOpen(open);

    // the choice is kept for wide screens; on a phone the list just closes again
    if (!onPhone()) {
      save('menu-open', open);
    }
  };

  return (
    <>
      {headMetadata}
      <AppHeader
        doc={doc}
        docUrl={docUrl}
        lessonCount={lessons.length}
        sync={sync}
        section={section}
        hasFeedback={hasFeedback}
        onSync={() => void syncDocument()}
      />
      <div className={'shell' + (menuOpen ? '' : ' menu-closed')}>
        <AppSidebar
          menuOpen={menuOpen}
          menuSection={menuSection}
          hiddenSections={settings.hidden}
          hardCount={hardCount}
          unseenNews={unseenNews}
          onToggle={toggleMenu}
          onClosePhone={() => setMenuOpen(false)}
        />
        <AppContent
          section={section}
          doc={doc}
          docId={docId}
          docUrl={docUrl}
          isNotionDoc={notion}
          docTarget={docTarget}
          sync={sync}
          lessons={lessons}
          lesson={lesson}
          missedLesson={missedLesson}
          missedPath={missedPath}
          bank={bank}
          hasClaude={hasClaude}
          zoomReady={zoomReady}
          jitsiAppId={jitsiAppId}
          boardServer={boardServer}
          onChangeDoc={() => setChanging(true)}
          onNewsSeen={() => setUnseenNews(false)}
        />
      </div>
      {/* a new page or lesson closes the menu */}
      <WordActions
        key={`${section}:${currentLessonKey ?? ''}`}
        hasClaude={hasClaude}
        docId={docId}
        lesson={section === 'lessons' || section === 'call' ? lesson : null}
        canWrite={!!docTarget.docWriter}
      />
      <SpeechNote />
      <TooltipLayer />
    </>
  );
};

export default App;
