import { type FC, useEffect, useMemo, useRef, useState } from 'react';

import { useSettings } from '@/shared/config';
import { common, useTranslation } from '@/shared/i18n';
import { useCopyFeedback } from '@/shared/lib/useCopyFeedback';
import { Button, Note } from '@/shared/ui/controls';
import LanguagePicker from '@/shared/ui/LanguagePicker';
import PageHead from '@/shared/ui/PageHead';

import { levelTest } from '../i18n/levelTest';
import { loadBank } from '../model/banks';
import { buildSessionItems, evaluateTest } from '../model/evaluate';
import {
  clearTestDraft,
  hasStoredTest,
  loadTestDraft,
  loadTestResult,
  saveTestDraft,
  saveTestResult,
} from '../model/storage';
import {
  type AnswerValue,
  type SavedTestResult,
  type TestDraft,
  type TestEvaluation,
  type TestKind,
  type TestQuestion,
  TEST_KINDS,
} from '../model/types';
import CombinedReportPanel from './CombinedReportPanel';
import styles from './LevelTest.module.css';
import TestOverviewCard from './TestOverviewCard';
import TestReport from './TestReport';
import TestRunner from './TestRunner';

type View =
  | { screen: 'overview' }
  | { screen: 'running'; kind: TestKind }
  | { screen: 'report'; kind: TestKind };

type LevelTestProps = {
  standalone?: boolean;
};

const emptyRecord = <Value,>(): Record<TestKind, Value | null> => ({
  grammar: null,
  vocabulary: null,
  'grammar-a1': null,
  'grammar-a2': null,
  'vocabulary-a1': null,
  'vocabulary-a2': null,
});

/** French A1–B1 diagnostic tests (Grammar and Vocabulary, 45 mixed questions each). Works inside
    the app and as a standalone direct link at /level-test without a connected document. */
const LevelTest: FC<LevelTestProps> = ({ standalone = false }) => {
  const { t } = useTranslation(levelTest);
  const commonText = useTranslation(common);
  const settings = useSettings();

  const [studentName, setStudentName] = useState(() => settings.name);
  const [view, setView] = useState<View>({ screen: 'overview' });
  const [banks, setBanks] = useState<Record<TestKind, readonly TestQuestion[] | null>>(emptyRecord);
  const [results, setResults] = useState<Record<TestKind, SavedTestResult | null>>(emptyRecord);
  const [drafts, setDrafts] = useState<Record<TestKind, TestDraft | null>>(emptyRecord);
  const [loadingKind, setLoadingKind] = useState<TestKind | null>(null);
  const [hasLoadError, setLoadError] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);
  const mounted = useRef(true);
  const { isCopied: isLinkCopied, copy: copyLink } = useCopyFeedback();

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
    };
  }, []);

  // Only load banks for tests that already have saved progress or results on this device.
  useEffect(() => {
    const storedKinds = TEST_KINDS.filter(hasStoredTest);

    if (!storedKinds.length) {
      return;
    }

    let alive = true;
    void Promise.all(storedKinds.map(async (kind) => [kind, await loadBank(kind)] as const))
      .then((loaded) => {
        if (!alive) {
          return;
        }

        setLoadError(false);
        setBanks((previous) => {
          const next = { ...previous };

          for (const [kind, bank] of loaded) {
            next[kind] = bank;
          }

          return next;
        });
        setResults((previous) => {
          const next = { ...previous };

          for (const [kind, bank] of loaded) {
            next[kind] = loadTestResult(kind, bank);
          }

          return next;
        });
        setDrafts((previous) => {
          const next = { ...previous };

          for (const [kind, bank] of loaded) {
            next[kind] = loadTestDraft(kind, bank);
          }

          return next;
        });
      })
      .catch(() => {
        if (alive) {
          setLoadError(true);
        }
      });

    return () => {
      alive = false;
    };
  }, [reloadTick]);

  const evaluations = useMemo<Record<TestKind, TestEvaluation | null>>(() => {
    const next = emptyRecord<TestEvaluation>();

    for (const kind of TEST_KINDS) {
      const result = results[kind];
      const bank = banks[kind];

      if (result && bank) {
        next[kind] = evaluateTest(kind, bank, result.answers);
      }
    }

    return next;
  }, [banks, results]);

  const ensureBank = async (kind: TestKind): Promise<readonly TestQuestion[] | null> => {
    const existing = banks[kind];

    if (existing) {
      return existing;
    }

    setLoadError(false);
    setLoadingKind(kind);

    try {
      const loaded = await loadBank(kind);

      if (!mounted.current) {
        return null;
      }

      setBanks((previous) => ({ ...previous, [kind]: loaded }));

      return loaded;
    } catch {
      if (mounted.current) {
        setLoadError(true);
      }

      return null;
    } finally {
      if (mounted.current) {
        setLoadingKind((current) => (current === kind ? null : current));
      }
    }
  };

  const startFresh = async (kind: TestKind) => {
    const bank = await ensureBank(kind);

    if (!bank || !mounted.current) {
      return;
    }

    const draft: TestDraft = {
      kind,
      items: buildSessionItems(bank),
      answers: {},
      index: 0,
      startedAt: Date.now(),
    };
    saveTestDraft(draft);
    setDrafts((previous) => ({ ...previous, [kind]: draft }));
    setView({ screen: 'running', kind });
  };

  const resume = async (kind: TestKind) => {
    if (!drafts[kind]) {
      await startFresh(kind);

      return;
    }

    const bank = await ensureBank(kind);

    if (!bank || !mounted.current) {
      return;
    }

    setView({ screen: 'running', kind });
  };

  const recordAnswer = (
    kind: TestKind,
    questionId: string,
    answer: AnswerValue,
    advance: boolean
  ) => {
    const current = drafts[kind];

    if (!current) {
      return;
    }

    const nextIndex = advance
      ? Math.min(current.index + 1, current.items.length - 1)
      : current.index;
    const updated: TestDraft = {
      ...current,
      answers: { ...current.answers, [questionId]: answer },
      index: nextIndex,
    };
    saveTestDraft(updated);
    setDrafts((previous) => ({ ...previous, [kind]: updated }));
  };

  const navigateRunner = (kind: TestKind, nextIndex: number) => {
    const current = drafts[kind];

    if (!current) {
      return;
    }

    const bounded = Math.max(0, Math.min(nextIndex, current.items.length - 1));
    const updated: TestDraft = { ...current, index: bounded };
    saveTestDraft(updated);
    setDrafts((previous) => ({ ...previous, [kind]: updated }));
  };

  const finishTest = (kind: TestKind) => {
    const current = drafts[kind];

    if (!current) {
      return;
    }

    const saved: SavedTestResult = {
      kind,
      completedAt: Date.now(),
      answers: current.answers,
    };
    saveTestResult(saved);
    clearTestDraft(kind);
    setResults((previous) => ({ ...previous, [kind]: saved }));
    setDrafts((previous) => ({ ...previous, [kind]: null }));
    setView({ screen: 'report', kind });
  };

  let body;

  if (view.screen === 'running') {
    const activeDraft = drafts[view.kind];
    const activeBank = banks[view.kind];
    body =
      activeDraft && activeBank ? (
        <TestRunner
          draft={activeDraft}
          bank={activeBank}
          onAnswer={(questionId, answer, advance) =>
            recordAnswer(view.kind, questionId, answer, advance)
          }
          onNavigate={(nextIndex) => navigateRunner(view.kind, nextIndex)}
          onFinish={() => finishTest(view.kind)}
          onExit={() => setView({ screen: 'overview' })}
        />
      ) : null;
  } else if (view.screen === 'report') {
    const activeResult = results[view.kind];
    const activeEvaluation = evaluations[view.kind];
    body =
      activeResult && activeEvaluation ? (
        <TestReport
          evaluation={activeEvaluation}
          completedAt={activeResult.completedAt}
          studentName={studentName}
          onStudentNameChange={setStudentName}
          onRetake={() => void startFresh(view.kind)}
          onBack={() => setView({ screen: 'overview' })}
        />
      ) : null;
  } else {
    body = (
      <>
        <PageHead guide={standalone ? undefined : 'level-test'} title={t('title')}>
          {t('intro')}
        </PageHead>
        {standalone && <p className="hint">{t('standaloneNote')}</p>}
        {hasLoadError && (
          <Note tone="err" role="alert">
            <p>{commonText.t('somethingWrong')}</p>
            <Button
              onClick={() => {
                setLoadError(false);
                setReloadTick((previous) => previous + 1);
              }}
            >
              {commonText.t('tryAgain')}
            </Button>
          </Note>
        )}

        <div className={styles.cards}>
          {TEST_KINDS.map((kind) => (
            <TestOverviewCard
              key={kind}
              kind={kind}
              draft={drafts[kind]}
              result={results[kind]}
              evaluation={evaluations[kind]}
              isLoading={loadingKind === kind}
              onStartFresh={(chosen) => void startFresh(chosen)}
              onResume={(chosen) => void resume(chosen)}
              onViewReport={(chosen) => setView({ screen: 'report', kind: chosen })}
            />
          ))}
        </div>

        {evaluations.grammar && evaluations.vocabulary && results.grammar && results.vocabulary && (
          <CombinedReportPanel
            grammarEvaluation={evaluations.grammar}
            vocabularyEvaluation={evaluations.vocabulary}
            latestCompletedAt={Math.max(
              results.grammar.completedAt,
              results.vocabulary.completedAt
            )}
            studentName={studentName}
            onStudentNameChange={setStudentName}
          />
        )}

        {!standalone && (
          <section className={styles.panel}>
            <h2>{t('shareLinkHeading')}</h2>
            <p className="hint">{t('shareLinkHint')}</p>
            <div className="row-actions">
              <Button
                variant="ghost"
                onClick={() => void copyLink(`${window.location.origin}/level-test`)}
              >
                {isLinkCopied ? t('linkCopied') : t('copyTestLink')}
              </Button>
            </div>
          </section>
        )}
      </>
    );
  }

  if (standalone) {
    return (
      <>
        <header className={styles['standalone-bar']}>
          <span className={styles['standalone-brand']}>Cahier de français</span>
          <LanguagePicker />
        </header>
        <main className="page">{body}</main>
      </>
    );
  }

  return body;
};

export default LevelTest;
