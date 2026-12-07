import { useEffect, useRef, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { Button, Input } from '@/shared/ui/controls';

import { levelTest } from '../i18n/levelTest';
import { type ReportLabels, formatDiagnosticReport } from '../model/evaluate';
import { type TestEvaluation } from '../model/types';
import styles from './LevelTest.module.css';

// How long the "Copied" confirmation stays visible on the copy button (milliseconds).
const COPIED_DURATION_MS = 2500;

// Formats the localized label callbacks shared by single-test and combined reports.
export const useReportLabels = (): ReportLabels => {
  const { t } = useTranslation(levelTest);
  return {
    heading: t('reportHeading'),
    studentPrefix: t('reportStudent'),
    datePrefix: t('reportDate'),
    kindTitle: (kind) => t(`${kind}.title`),
    levelLabel: (level) => t(`level.${level}`),
    scoreSummary: (correct, total, percent, dontKnow) =>
      t('reportScore', { correct, total, percent, dontKnow }),
    byLevelPrefix: t('reportByLevel'),
    weakThemesHeading: t('reportWeakThemes'),
    noWeakThemes: t('noWeakThemes'),
    themeName: (theme) => t(`theme.${theme}`),
  };
};

// Detailed results screen: estimated CEFR level, band breakdown, weak themes, copyable report and mistakes.
const TestReport = ({
  evaluation,
  completedAt,
  studentName,
  onStudentNameChange,
  onRetake,
  onBack,
}: {
  evaluation: TestEvaluation;
  completedAt: number;
  studentName: string;
  onStudentNameChange: (next: string) => void;
  onRetake: () => void;
  onBack: () => void;
}) => {
  const { t, locale } = useTranslation(levelTest);
  const labels = useReportLabels();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const dateLabel = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(completedAt);

  const reportText = formatDiagnosticReport({
    evaluations: [evaluation],
    studentName,
    dateLabel,
    labels,
  });

  const copyReport = async () => {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), COPIED_DURATION_MS);
    } catch {
      // The full plain-text preview stays visible right below so the user can select and copy it.
    }
  };

  return (
    <div>
      <div className={styles['view-head']}>
        <h1>{t(`${evaluation.kind}.title`)}</h1>
        <Button variant="ghost" onClick={onRetake}>
          {t('retakeTest')}
        </Button>
        <Button variant="ghost" onClick={onBack}>
          {t('backToTests')}
        </Button>
      </div>

      <section className={styles['report-hero']}>
        <div>
          <div className={styles['hero-label']}>{t('estimatedLevel')}</div>
          <div className={styles['hero-level']}>{t(`level.${evaluation.estimatedLevel}`)}</div>
          <p className={styles['hero-stats']}>
            {t('scoreLine', {
              correct: evaluation.correct,
              total: evaluation.total,
              percent: evaluation.percent,
            })}
            {' · '}
            {t('wrongCount', { count: evaluation.wrong })}
            {' · '}
            {t('dontKnowCount', { count: evaluation.dontKnow })}
          </p>
        </div>
      </section>

      <section className={styles.panel}>
        <h2>{t('byLevelTitle')}</h2>
        <div className={styles['level-grid']}>
          {evaluation.levels.map((band) => (
            <div key={band.level} className={styles['level-card']}>
              <div className={styles['level-card-head']}>
                <span className={styles['level-name']}>{band.level}</span>
                <span className={styles['level-numbers']}>
                  {band.correct}/{band.total} ({band.percent}%)
                </span>
              </div>
              <div className={styles['bar-track']}>
                <div className={styles['bar-fill']} style={{ width: `${band.percent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.panel}>
        <h2>{t('weakThemesTitle')}</h2>
        {evaluation.weakThemes.length > 0 ? (
          <>
            <p className="hint">{t('weakThemesHint')}</p>
            <ul className={styles['theme-list']}>
              {evaluation.weakThemes.map((entry) => (
                <li key={entry.theme} className={styles['theme-row']}>
                  <span className={`${styles['theme-badge']} ${styles.weak}`}>{entry.level}</span>
                  <span className={styles['theme-title']}>{t(`theme.${entry.theme}`)}</span>
                  <span className={`${styles['theme-score']} ${styles.weak}`}>
                    {entry.correct}/{entry.total}
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="feedback ok">{t('noWeakThemes')}</p>
        )}
      </section>

      <section className={styles.panel}>
        <h2>{t('copyReportTitle')}</h2>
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
          <Button variant="primary" onClick={() => void copyReport()}>
            {copied ? t('copied') : t('copyReport')}
          </Button>
        </div>
        <pre className={styles['report-preview']}>{reportText}</pre>
      </section>

      <details className={styles['details-block']}>
        <summary>{t('allThemesTitle')}</summary>
        <ul className={styles['theme-list']}>
          {evaluation.themes.map((entry) => (
            <li key={entry.theme} className={styles['theme-row']}>
              <span className={`${styles['theme-badge']}${entry.weak ? ` ${styles.weak}` : ''}`}>
                {entry.level}
              </span>
              <span className={styles['theme-title']}>{t(`theme.${entry.theme}`)}</span>
              <span className={`${styles['theme-score']}${entry.weak ? ` ${styles.weak}` : ''}`}>
                {entry.correct}/{entry.total}
              </span>
            </li>
          ))}
        </ul>
      </details>

      {evaluation.missed.length > 0 && (
        <details className={styles['details-block']}>
          <summary>{t('reviewMistakes', { count: evaluation.missed.length })}</summary>
          <ul className={styles['mistake-list']}>
            {evaluation.missed.map((item) => {
              const chosenText =
                item.chosen === null ? t('dontKnow') : item.question.options[item.chosen];
              const rightText = item.question.options[item.question.answer];
              return (
                <li key={item.question.id} className={styles['mistake-item']}>
                  <p className={styles['mistake-prompt']} lang="fr">
                    {item.question.prompt}
                  </p>
                  <p className={styles['mistake-meta']}>
                    <span>
                      {t('yourAnswer')}{' '}
                      <span
                        className={styles['mistake-wrong']}
                        lang={item.chosen === null ? undefined : 'fr'}
                      >
                        {chosenText}
                      </span>
                    </span>
                    <span>
                      {t('correctAnswer')}{' '}
                      <span className={styles['mistake-right']} lang="fr">
                        {rightText}
                      </span>
                    </span>
                  </p>
                  <p className={styles['mistake-theme']}>
                    [{item.question.level}] {t(`theme.${item.question.theme}`)}
                  </p>
                </li>
              );
            })}
          </ul>
        </details>
      )}
    </div>
  );
};

export default TestReport;
