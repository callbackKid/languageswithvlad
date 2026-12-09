import { type FC, useMemo, useState } from 'react';

import { useSettings } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { useCopyFeedback } from '@/shared/lib/useCopyFeedback';
import { Button } from '@/shared/ui/controls';
import LanguagePicker from '@/shared/ui/LanguagePicker';
import PageHead from '@/shared/ui/PageHead';

import { levelTest } from '../i18n/levelTest';
import { bankForKind } from '../model/banks';
import { buildSessionItems, evaluateTest } from '../model/evaluate';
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

/** French A1–B1 diagnostic tests (Grammar and Vocabulary, 45 mixed questions each). Works inside
    the app and as a standalone direct link at /level-test without a connected document. */
const LevelTest: FC<LevelTestProps> = ({ standalone = false }) => {
  const { t } = useTranslation(levelTest);
  const settings = useSettings();

  const [studentName, setStudentName] = useState(() => settings.name);
  const [view, setView] = useState<View>({ screen: 'overview' });
  const [results, setResults] = useState<Record<TestKind, SavedTestResult | null>>(() => ({
    grammar: loadTestResult('grammar', bankForKind('grammar')),
    vocabulary: loadTestResult('vocabulary', bankForKind('vocabulary')),
    'grammar-a1': loadTestResult('grammar-a1', bankForKind('grammar-a1')),
    'grammar-a2': loadTestResult('grammar-a2', bankForKind('grammar-a2')),
    'vocabulary-a1': loadTestResult('vocabulary-a1', bankForKind('vocabulary-a1')),
    'vocabulary-a2': loadTestResult('vocabulary-a2', bankForKind('vocabulary-a2')),
  }));
  const [drafts, setDrafts] = useState<Record<TestKind, TestDraft | null>>(() => ({
    grammar: loadTestDraft('grammar', bankForKind('grammar')),
    vocabulary: loadTestDraft('vocabulary', bankForKind('vocabulary')),
    'grammar-a1': loadTestDraft('grammar-a1', bankForKind('grammar-a1')),
    'grammar-a2': loadTestDraft('grammar-a2', bankForKind('grammar-a2')),
    'vocabulary-a1': loadTestDraft('vocabulary-a1', bankForKind('vocabulary-a1')),
    'vocabulary-a2': loadTestDraft('vocabulary-a2', bankForKind('vocabulary-a2')),
  }));
  const { isCopied: isLinkCopied, copy: copyLink } = useCopyFeedback();

  const evaluations = useMemo(
    () => ({
      grammar: results.grammar
        ? evaluateTest('grammar', bankForKind('grammar'), results.grammar.answers)
        : null,
      vocabulary: results.vocabulary
        ? evaluateTest('vocabulary', bankForKind('vocabulary'), results.vocabulary.answers)
        : null,
      'grammar-a1': results['grammar-a1']
        ? evaluateTest('grammar-a1', bankForKind('grammar-a1'), results['grammar-a1'].answers)
        : null,
      'grammar-a2': results['grammar-a2']
        ? evaluateTest('grammar-a2', bankForKind('grammar-a2'), results['grammar-a2'].answers)
        : null,
      'vocabulary-a1': results['vocabulary-a1']
        ? evaluateTest(
            'vocabulary-a1',
            bankForKind('vocabulary-a1'),
            results['vocabulary-a1'].answers
          )
        : null,
      'vocabulary-a2': results['vocabulary-a2']
        ? evaluateTest(
            'vocabulary-a2',
            bankForKind('vocabulary-a2'),
            results['vocabulary-a2'].answers
          )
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
          {TEST_KINDS.map((kind) => (
            <TestOverviewCard
              key={kind}
              kind={kind}
              draft={drafts[kind]}
              result={results[kind]}
              evaluation={evaluations[kind]}
              onStartFresh={startFresh}
              onResume={resume}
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
