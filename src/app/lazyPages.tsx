import { type ComponentType, type FC, lazy } from 'react';

import { type Section, parsePath } from '@/shared/config';
import { common, useTranslation } from '@/shared/i18n';
import { Button, Note, Spinner } from '@/shared/ui/controls';

const PageUnavailable: FC = () => {
  const { t } = useTranslation(common);

  return (
    <Note tone="err" role="alert">
      <p>{t('somethingWrong')}</p>
      <Button onClick={() => window.location.reload()}>{t('tryAgain')}</Button>
    </Note>
  );
};

type PageLoadingProps = {
  title: string;
};

export const PageLoading: FC<PageLoadingProps> = ({ title }) => (
  <p className="hint" role="status">
    <Spinner /> {title}…
  </p>
);

const loadLessons = () => import('@/pages/lessons');
export const Lessons = lazy(() =>
  loadLessons().then(
    ({ Lessons }) => ({ default: Lessons }),
    () => ({ default: PageUnavailable })
  )
);

const loadEverydayFrench = () => import('@/pages/everyday-french');
export const EverydayFrench = lazy(() =>
  loadEverydayFrench().then(
    ({ EverydayFrench }) => ({ default: EverydayFrench }),
    () => ({ default: PageUnavailable })
  )
);

const loadVerbsPage = () => import('@/pages/verbs');
export const VerbsPage = lazy(() =>
  loadVerbsPage().then(
    ({ VerbsPage }) => ({ default: VerbsPage }),
    () => ({ default: PageUnavailable })
  )
);

const loadPhoneticsPage = () => import('@/pages/phonetics');
export const PhoneticsPage = lazy(() =>
  loadPhoneticsPage().then(
    ({ PhoneticsPage }) => ({ default: PhoneticsPage }),
    () => ({ default: PageUnavailable })
  )
);

const loadNews = () => import('@/pages/news');
export const News = lazy(() =>
  loadNews().then(
    ({ News }) => ({ default: News }),
    () => ({ default: PageUnavailable })
  )
);

const loadTutorial = () => import('@/pages/tutorial');
export const Tutorial = lazy(() =>
  loadTutorial().then(
    ({ Tutorial }) => ({ default: Tutorial }),
    () => ({ default: PageUnavailable })
  )
);

const loadLessonMode = () => import('@/pages/call');
export const LessonMode = lazy(() =>
  loadLessonMode().then(
    ({ LessonMode }) => ({ default: LessonMode }),
    () => ({ default: PageUnavailable })
  )
);

const loadMistakes = () => import('@/pages/mistakes');
export const Mistakes = lazy(() =>
  loadMistakes().then(
    ({ Mistakes }) => ({ default: Mistakes }),
    () => ({ default: PageUnavailable })
  )
);

const loadGames = () => import('@/pages/games');
export const Games = lazy(() =>
  loadGames().then(
    ({ Games }) => ({ default: Games }),
    () => ({ default: PageUnavailable })
  )
);

const loadSettings = () => import('@/pages/settings');
export const Settings = lazy(() =>
  loadSettings().then(
    ({ Settings }) => ({ default: Settings }),
    () => ({ default: PageUnavailable })
  )
);

const loadPhotoSection = () => import('@/pages/photo');
export const PhotoSection = lazy(() =>
  loadPhotoSection().then(
    ({ PhotoSection }) => ({ default: PhotoSection }),
    () => ({ default: PageUnavailable })
  )
);

const loadStats = () => import('@/pages/stats');
export const Stats = lazy(() =>
  loadStats().then(
    ({ Stats }) => ({ default: Stats }),
    () => ({ default: PageUnavailable })
  )
);

const loadReader = () => import('@/pages/text');
export const Reader = lazy(() =>
  loadReader().then(
    ({ Reader }) => ({ default: Reader }),
    () => ({ default: PageUnavailable })
  )
);

const loadDiscuss = () => import('@/widgets/discussion');
export const Discuss = lazy(() =>
  loadDiscuss().then(
    ({ Discuss }) => ({ default: Discuss }),
    () => ({ default: PageUnavailable })
  )
);

const FeedbackUnavailable: FC = () => null;
const loadFeedback = () => import('@/widgets/feedback');
export const Feedback = lazy<ComponentType<{ docTitle: string }>>(() =>
  loadFeedback().then(
    ({ Feedback }) => ({ default: Feedback }),
    () => ({ default: FeedbackUnavailable })
  )
);

const loadMyWords = () => import('@/pages/my-words');
export const MyWords = lazy(() =>
  loadMyWords().then(
    ({ MyWords }) => ({ default: MyWords }),
    () => ({ default: PageUnavailable })
  )
);

const loadLessonDocument = () => import('@/pages/document');
export const LessonDocument = lazy(() =>
  loadLessonDocument().then(
    ({ LessonDocument }) => ({ default: LessonDocument }),
    () => ({ default: PageUnavailable })
  )
);

const loadLevelTest = () => import('@/pages/level-test');
export const LevelTest = lazy(() =>
  loadLevelTest().then(
    ({ LevelTest }) => ({ default: LevelTest }),
    () => ({ default: PageUnavailable })
  )
);

const SECONDARY_LOADERS: Partial<Record<Section, () => Promise<unknown>>> = {
  call: loadLessonMode,
  discuss: loadDiscuss,
  document: loadLessonDocument,
  'everyday-french': loadEverydayFrench,
  games: loadGames,
  lessons: loadLessons,
  phonetics: loadPhoneticsPage,
  verbs: loadVerbsPage,
  'level-test': loadLevelTest,
  mine: loadMyWords,
  mistakes: loadMistakes,
  news: loadNews,
  photo: loadPhotoSection,
  practice: loadLessons,
  settings: loadSettings,
  stats: loadStats,
  text: loadReader,
  tutorial: loadTutorial,
};

// Start a direct link's route download alongside the interface catalog.
export const preloadSecondaryPage = (path: string) => {
  const section = parsePath(path)?.section;
  const load = section ? SECONDARY_LOADERS[section] : undefined;

  if (load) {
    void load().catch(() => undefined);
  }
};
