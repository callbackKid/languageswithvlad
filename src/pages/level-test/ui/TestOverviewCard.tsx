import { type FC, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';
import InlineConfirm from '@/shared/ui/InlineConfirm';

import { levelTest } from '../i18n/levelTest';
import { BANK_LENGTHS } from '../model/banks';
import {
  type SavedTestResult,
  type TestDraft,
  type TestEvaluation,
  type TestKind,
} from '../model/types';
import styles from './LevelTest.module.css';

const QUESTION_COUNT_KEY: Record<
  TestKind,
  'questionCount' | 'questionCountA1' | 'questionCountA2'
> = {
  grammar: 'questionCount',
  vocabulary: 'questionCount',
  'grammar-a1': 'questionCountA1',
  'grammar-a2': 'questionCountA2',
  'vocabulary-a1': 'questionCountA1',
  'vocabulary-a2': 'questionCountA2',
};

export const formatTestDate = (timestamp: number, locale: string) =>
  new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(timestamp);

type TestOverviewCardProps = {
  kind: TestKind;
  draft: TestDraft | null;
  result: SavedTestResult | null;
  evaluation: TestEvaluation | null;
  isLoading: boolean;
  onStartFresh: (kind: TestKind) => void;
  onResume: (kind: TestKind) => void;
  onViewReport: (kind: TestKind) => void;
};

const TestOverviewCard: FC<TestOverviewCardProps> = ({
  kind,
  draft,
  result,
  evaluation,
  isLoading,
  onStartFresh,
  onResume,
  onViewReport,
}) => {
  const { t, locale } = useTranslation(levelTest);
  const [isConfirmingRetake, setIsConfirmingRetake] = useState(false);

  const total = BANK_LENGTHS[kind];
  const answered = draft ? Object.keys(draft.answers).length : 0;

  let actions = (
    <Button variant="primary" disabled={isLoading} onClick={() => onStartFresh(kind)}>
      {t('startTest')}
    </Button>
  );

  if (draft) {
    actions = (
      <>
        <Button variant="primary" disabled={isLoading} onClick={() => onResume(kind)}>
          {t('resumeTest')}
        </Button>
        <Button
          variant="ghost"
          disabled={isLoading}
          aria-expanded={isConfirmingRetake}
          onClick={() => setIsConfirmingRetake(!isConfirmingRetake)}
        >
          {t('retakeTest')}
        </Button>
      </>
    );
  } else if (result) {
    actions = (
      <>
        <Button variant="primary" disabled={isLoading} onClick={() => onViewReport(kind)}>
          {t('viewReport')}
        </Button>
        <Button variant="ghost" disabled={isLoading} onClick={() => onStartFresh(kind)}>
          {t('retakeTest')}
        </Button>
      </>
    );
  }

  return (
    <section className={styles.card}>
      <div className={styles['card-head']}>
        <h2>{t(`${kind}.title`)}</h2>
        {evaluation && (
          <span className={styles['level-pill']}>{t(`level.${evaluation.estimatedLevel}`)}</span>
        )}
      </div>
      <p className={styles['card-summary']}>{t(`${kind}.summary`)}</p>
      <p className={styles['card-meta']}>
        {t(QUESTION_COUNT_KEY[kind], { count: total })}
        {' · '}
        {draft && t('inProgress', { answered, total })}
        {!draft && result && t('completedOn', { date: formatTestDate(result.completedAt, locale) })}
        {!draft && !result && t('notStarted')}
      </p>
      <div className={styles['card-actions']}>{actions}</div>
      {draft && isConfirmingRetake && (
        <InlineConfirm
          question={t('retakeConfirm')}
          yesLabel={t('retakeTest')}
          onYes={() => {
            setIsConfirmingRetake(false);
            onStartFresh(kind);
          }}
          onNo={() => setIsConfirmingRetake(false)}
        />
      )}
    </section>
  );
};

export default TestOverviewCard;
