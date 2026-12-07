import { useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { useCopyFeedback } from '@/shared/lib/useCopyFeedback';
import { Button, Input } from '@/shared/ui/controls';

import { levelTest } from '../i18n/levelTest';
import { formatDiagnosticReport } from '../model/evaluate';
import { type TestEvaluation } from '../model/types';
import styles from './LevelTest.module.css';
import { formatTestDate } from './TestOverviewCard';
import { useReportLabels } from './TestReport';

// Combined Grammar + Vocabulary report preview and copy panel shown once both tests are done.
const CombinedReportPanel = ({
  grammarEvaluation,
  vocabularyEvaluation,
  latestCompletedAt,
  studentName,
  onStudentNameChange,
}: {
  grammarEvaluation: TestEvaluation;
  vocabularyEvaluation: TestEvaluation;
  latestCompletedAt: number;
  studentName: string;
  onStudentNameChange: (next: string) => void;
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
      <pre className={styles['report-preview']}>{combinedReport}</pre>
    </section>
  );
};

export default CombinedReportPanel;
