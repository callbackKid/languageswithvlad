import { useEffect, useMemo, useRef, useState } from 'react';

import { useSettings } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { Button, Input } from '@/shared/ui/controls';
import LanguagePicker from '@/shared/ui/LanguagePicker';
import PageHead from '@/shared/ui/PageHead';

import { levelTest } from '../i18n/levelTest';
import { bankForKind } from '../model/banks';
import { buildSessionItems, evaluateTest, formatDiagnosticReport } from '../model/evaluate';
import {
  clearTestDraft,
  loadTestDraft,
  loadTestResult,
  saveTestDraft,
  saveTestResult,
} from '../model/storage';
import {
  type AnswerValue,
  type SavedTestResult,
  type TestDraft,
  type TestKind,
  TEST_KINDS,
} from '../model/types';
import styles from './LevelTest.module.css';
import TestReport, { useReportLabels } from './TestReport';
import TestRunner from './TestRunner';

// How long "Copied" / "Link copied" stays visible after copying (milliseconds).
const COPIED_DURATION_MS = 2500;

type View =
  | { screen: 'overview' }
  | { screen: 'running'; kind: TestKind }
  | { screen: 'report'; kind: TestKind };

/** French A1–B1 diagnostic tests (Grammar and Vocabulary, 45 mixed questions each). Works inside
    the app and as a standalone direct link at /level-test without a connected document. */
const LevelTest = ({ standalone = false }: { standalone?: boolean }) => {
  const { t, locale } = useTranslation(levelTest);
  const labels = useReportLabels();
  const settings = useSettings();

  const [studentName, setStudentName] = useState(() => settings.name);
  const [view, setView] = useState<View>({ screen: 'overview' });
  const [results, setResults] = useState<Record<TestKind, SavedTestResult | null>>(() => ({
    grammar: loadTestResult('grammar', bankForKind('grammar')),
    vocabulary: loadTestResult('vocabulary', bankForKind('vocabulary')),
  }));
  const [drafts, setDrafts] = useState<Record<TestKind, TestDraft | null>>(() => ({
    grammar: loadTestDraft('grammar', bankForKind('grammar')),
    vocabulary: loadTestDraft('vocabulary', bankForKind('vocabulary')),
  }));
  const [copiedCombined, setCopiedCombined] = useState(false);
  const [includeMistakes, setIncludeMistakes] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const combinedTimer = useRef<number | null>(null);
  const linkTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (combinedTimer.current !== null) {
        window.clearTimeout(combinedTimer.current);
      }
      if (linkTimer.current !== null) {
        window.clearTimeout(linkTimer.current);
      }
    };
  }, []);

  const evaluations = useMemo(
    () => ({
      grammar: results.grammar
        ? evaluateTest('grammar', bankForKind('grammar'), results.grammar.answers)
        : null,
      vocabulary: results.vocabulary
        ? evaluateTest('vocabulary', bankForKind('vocabulary'), results.vocabulary.answers)
        : null,
    }),
    [results]
  );

  const startFresh = (kind: TestKind) => {
    const draft: TestDraft = {
      kind,
      items: buildSessionItems(bankForKind(kind)),
      answers: {},
      index: 0,
      startedAt: Date.now(),
    };
    saveTestDraft(draft);
    setDrafts((previous) => ({ ...previous, [kind]: draft }));
    setView({ screen: 'running', kind });
  };

  const resume = (kind: TestKind) => {
    if (!drafts[kind]) {
      startFresh(kind);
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

  const formatDate = (timestamp: number) =>
    new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(timestamp);

  const combinedReport =
    evaluations.grammar && evaluations.vocabulary && results.grammar && results.vocabulary
      ? formatDiagnosticReport({
          evaluations: [evaluations.grammar, evaluations.vocabulary],
          studentName,
          dateLabel: formatDate(
            Math.max(results.grammar.completedAt, results.vocabulary.completedAt)
          ),
          labels,
          includeMistakes,
        })
      : null;

  const copyCombined = async () => {
    if (!combinedReport) {
      return;
    }
    try {
      await navigator.clipboard.writeText(combinedReport);
      setCopiedCombined(true);
      if (combinedTimer.current !== null) {
        window.clearTimeout(combinedTimer.current);
      }
      combinedTimer.current = window.setTimeout(() => setCopiedCombined(false), COPIED_DURATION_MS);
    } catch {
      // The formatted report stays visible below for manual selection.
    }
  };

  const copyStandaloneLink = async () => {
    const link = `${window.location.origin}/level-test`;
    try {
      await navigator.clipboard.writeText(link);
      setCopiedLink(true);
      if (linkTimer.current !== null) {
        window.clearTimeout(linkTimer.current);
      }
      linkTimer.current = window.setTimeout(() => setCopiedLink(false), COPIED_DURATION_MS);
    } catch {
      // Clipboard blocked in this browser context.
    }
  };

  let body;
  if (view.screen === 'running') {
    const activeDraft = drafts[view.kind];
    body = activeDraft ? (
      <TestRunner
        draft={activeDraft}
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
          onRetake={() => startFresh(view.kind)}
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

        <div className={styles.cards}>
          {TEST_KINDS.map((kind) => {
            const total = bankForKind(kind).length;
            const draft = drafts[kind];
            const result = results[kind];
            const evaluation = evaluations[kind];
            const answered = draft ? Object.keys(draft.answers).length : 0;

            let actions = (
              <Button variant="primary" onClick={() => startFresh(kind)}>
                {t('startTest')}
              </Button>
            );
            if (draft) {
              actions = (
                <>
                  <Button variant="primary" onClick={() => resume(kind)}>
                    {t('resumeTest')}
                  </Button>
                  <Button variant="ghost" onClick={() => startFresh(kind)}>
                    {t('retakeTest')}
                  </Button>
                </>
              );
            } else if (result) {
              actions = (
                <>
                  <Button variant="primary" onClick={() => setView({ screen: 'report', kind })}>
                    {t('viewReport')}
                  </Button>
                  <Button variant="ghost" onClick={() => startFresh(kind)}>
                    {t('retakeTest')}
                  </Button>
                </>
              );
            }

            return (
              <section key={kind} className={styles.card}>
                <div className={styles['card-head']}>
                  <h2>{t(`${kind}.title`)}</h2>
                  {evaluation && (
                    <span className={styles['level-pill']}>
                      {t(`level.${evaluation.estimatedLevel}`)}
                    </span>
                  )}
                </div>
                <p className={styles['card-summary']}>{t(`${kind}.summary`)}</p>
                <p className={styles['card-meta']}>
                  {t('questionCount', { count: total })}
                  {' · '}
                  {draft && t('inProgress', { answered, total })}
                  {!draft && result && t('completedOn', { date: formatDate(result.completedAt) })}
                  {!draft && !result && t('notStarted')}
                </p>
                <div className={styles['card-actions']}>{actions}</div>
              </section>
            );
          })}
        </div>

        {combinedReport && (
          <section className={styles.panel}>
            <h2>{t('combinedHeading')}</h2>
            <p className="hint">{t('combinedHint')}</p>
            <div className={styles['name-row']}>
              <label className={styles['name-field']}>
                <span>{t('studentNameLabel')}</span>
                <Input
                  type="text"
                  value={studentName}
                  placeholder={t('studentNamePlaceholder')}
                  onChange={(event) => setStudentName(event.target.value)}
                />
              </label>
              <Button variant="primary" onClick={() => void copyCombined()}>
                {copiedCombined ? t('copied') : t('copyCombined')}
              </Button>
            </div>
            <label className={styles['include-check']}>
              <Input
                type="checkbox"
                checked={includeMistakes}
                onChange={(event) => setIncludeMistakes(event.target.checked)}
              />
              <span>{t('includeMistakesLabel')}</span>
            </label>
            <pre className={styles['report-preview']}>{combinedReport}</pre>
          </section>
        )}

        {!standalone && (
          <section className={styles.panel}>
            <h2>{t('shareLinkHeading')}</h2>
            <p className="hint">{t('shareLinkHint')}</p>
            <div className="row-actions">
              <Button variant="ghost" onClick={() => void copyStandaloneLink()}>
                {copiedLink ? t('linkCopied') : t('copyTestLink')}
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
