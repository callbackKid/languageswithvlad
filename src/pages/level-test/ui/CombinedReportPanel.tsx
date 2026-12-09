import { type FC, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { useCopyFeedback } from '@/shared/lib/useCopyFeedback';
import { Button, Input } from '@/shared/ui/controls';

import { levelTest } from '../i18n/levelTest';
import { formatDiagnosticReport } from '../model/evaluate';
import { type TestEvaluation } from '../model/types';
import styles from './LevelTest.module.css';
import { formatTestDate } from './TestOverviewCard';
import { MAX_STUDENT_NAME_LENGTH, useReportLabels } from './TestReport';

type CombinedReportPanelProps = {
  grammarEvaluation: TestEvaluation;
  vocabularyEvaluation: TestEvaluation;
  latestCompletedAt: number;
  studentName: string;
  onStudentNameChange: (next: string) => void;
};

const CombinedReportPanel: FC<CombinedReportPanelProps> = ({
  grammarEvaluation,
  vocabularyEvaluation,
  latestCompletedAt,
  studentName,
  onStudentNameChange,
}) => {
  const { t, locale } = useTranslation(levelTest);
  const labels = useReportLabels();
  const [hasMistakesIncluded, setHasMistakesIncluded] = useState(true);
  const { isCopied, copy } = useCopyFeedback();

  const hasAnyMissed =
    grammarEvaluation.missed.length > 0 || vocabularyEvaluation.missed.length > 0;
  const combinedReport = formatDiagnosticReport({
    evaluations: [grammarEvaluation, vocabularyEvaluation],
    studentName,
    dateLabel: formatTestDate(latestCompletedAt, locale),
    labels,
    includeMistakes: hasMistakesIncluded,
  });

  return (
    <section className={styles.panel}>
      <h2>{t('combinedHeading')}</h2>
      <p className="hint">{t('combinedHint')}</p>
      <div className={styles['name-row']}>
        <label className={styles['name-field']}>
          <span>{t('studentNameLabel')}</span>
          <Input
            type="text"
            value={studentName}
            maxLength={MAX_STUDENT_NAME_LENGTH}
            placeholder={t('studentNamePlaceholder')}
            onChange={(event) => onStudentNameChange(event.target.value)}
          />
        </label>
        <Button variant="primary" onClick={() => void copy(combinedReport)}>
          {isCopied ? t('copied') : t('copyCombined')}
        </Button>
      </div>
      {hasAnyMissed && (
        <label className={styles['include-check']}>
          <Input
            type="checkbox"
            checked={hasMistakesIncluded}
            onChange={(event) => setHasMistakesIncluded(event.target.checked)}
          />
          <span>{t('includeMistakesLabel')}</span>
        </label>
      )}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollable report preview needs keyboard focus (axe scrollable-region-focusable) */}
      <pre className={styles['report-preview']} tabIndex={0}>
        {combinedReport}
      </pre>
    </section>
  );
};

export default CombinedReportPanel;
