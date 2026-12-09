import { type FC, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { useCopyFeedback } from '@/shared/lib/useCopyFeedback';
import { Button, Input } from '@/shared/ui/controls';

import { levelTest } from '../i18n/levelTest';
import { type ReportLabels, formatDiagnosticReport } from '../model/evaluate';
import { type TestEvaluation, type TestKind } from '../model/types';
import styles from './LevelTest.module.css';
import { formatTestDate } from './TestOverviewCard';

// Matches the profile student name limit in Settings.
export const MAX_STUDENT_NAME_LENGTH = 60;

const NO_WEAK_THEMES_KEY: Record<TestKind, 'noWeakThemes' | 'noWeakThemesA1' | 'noWeakThemesA2'> = {
  grammar: 'noWeakThemes',
  vocabulary: 'noWeakThemes',
  'grammar-a1': 'noWeakThemesA1',
  'grammar-a2': 'noWeakThemesA2',
  'vocabulary-a1': 'noWeakThemesA1',
  'vocabulary-a2': 'noWeakThemesA2',
};

const WEAK_THEMES_HINT_KEY: Record<
  TestKind,
  'weakThemesHint' | 'weakThemesHintA1' | 'weakThemesHintA2'
> = {
  grammar: 'weakThemesHint',
  vocabulary: 'weakThemesHint',
  'grammar-a1': 'weakThemesHintA1',
  'grammar-a2': 'weakThemesHintA2',
  'vocabulary-a1': 'weakThemesHintA1',
  'vocabulary-a2': 'weakThemesHintA2',
};

const isTwoPerThemeKind = (kind: TestKind) =>
  kind === 'grammar-a1' ||
  kind === 'grammar-a2' ||
  kind === 'vocabulary-a1' ||
  kind === 'vocabulary-a2';

export const useReportLabels = (kind: TestKind = 'grammar'): ReportLabels => {
  const { t } = useTranslation(levelTest);
  const isTwoPerTheme = isTwoPerThemeKind(kind);
  return {
    heading: t('reportHeading'),
    studentPrefix: t('reportStudent'),
    datePrefix: t('reportDate'),
    kindTitle: (entryKind) => t(`${entryKind}.title`),
    levelLabel: (level) => t(`level.${level}`),
    scoreSummary: (correct, total, percent, wrong, dontKnow) =>
      t('reportScore', { correct, total, percent, wrong, dontKnow }),
    byLevelPrefix: t('reportByLevel'),
    weakThemesHeading: t('reportWeakThemes'),
    noWeakThemes: t(NO_WEAK_THEMES_KEY[kind]),
    borderlineThemesHeading: t(
      isTwoPerTheme ? 'reportBorderlineThemesA1' : 'reportBorderlineThemes'
    ),
    solidThemesHeading: t(isTwoPerTheme ? 'reportSolidThemesA1' : 'reportSolidThemes'),
    themeBreakdown: (correct, total, wrong, dontKnow) =>
      t('reportThemeBreakdown', { correct, total, wrong, dontKnow }),
    mistakesHeading: (count) => t('reportMistakesHeading', { count }),
    dontKnowLabel: t('dontKnow'),
    correctAnswerTag: (answer) => t('reportCorrectTag', { answer }),
    themeName: (theme) => t(`theme.${theme}`),
  };
};

type TestReportProps = {
  evaluation: TestEvaluation;
  completedAt: number;
  studentName: string;
  onStudentNameChange: (next: string) => void;
  onRetake: () => void;
  onBack: () => void;
};

const TestReport: FC<TestReportProps> = ({
  evaluation,
  completedAt,
  studentName,
  onStudentNameChange,
  onRetake,
  onBack,
}) => {
  const { t, locale } = useTranslation(levelTest);
  const isTwoPerTheme = isTwoPerThemeKind(evaluation.kind);
  const labels = useReportLabels(evaluation.kind);
  const { isCopied, copy } = useCopyFeedback();
  const [hasMistakesIncluded, setHasMistakesIncluded] = useState(true);

  const dateLabel = formatTestDate(completedAt, locale);

  const reportText = formatDiagnosticReport({
    evaluations: [evaluation],
    studentName,
    dateLabel,
    labels,
    includeMistakes: hasMistakesIncluded,
  });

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

      {evaluation.levels.length > 1 && (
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
      )}

      <section className={styles.panel}>
        <h2>{t('weakThemesTitle')}</h2>
        {evaluation.weakThemes.length > 0 ? (
          <>
            <p className="hint">{t(WEAK_THEMES_HINT_KEY[evaluation.kind])}</p>
            <ul className={styles['theme-list']}>
              {evaluation.weakThemes.map((entry) => (
                <li key={entry.theme} className={styles['theme-row']}>
                  <span className={`${styles['theme-badge']} ${styles.weak}`}>{entry.level}</span>
                  <span className={styles['theme-title']}>{t(`theme.${entry.theme}`)}</span>
                  <span className={`${styles['theme-score']} ${styles.weak}`}>
                    {t('reportThemeBreakdown', {
                      correct: entry.correct,
                      total: entry.total,
                      wrong: entry.wrong,
                      dontKnow: entry.dontKnow,
                    })}
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="feedback ok">{t(NO_WEAK_THEMES_KEY[evaluation.kind])}</p>
        )}
      </section>

      {evaluation.borderlineThemes.length > 0 && (
        <section className={styles.panel}>
          <h2>{t(isTwoPerTheme ? 'borderlineThemesTitleA1' : 'borderlineThemesTitle')}</h2>
          <ul className={styles['theme-list']}>
            {evaluation.borderlineThemes.map((entry) => (
              <li key={entry.theme} className={styles['theme-row']}>
                <span className={styles['theme-badge']}>{entry.level}</span>
                <span className={styles['theme-title']}>{t(`theme.${entry.theme}`)}</span>
                <span className={styles['theme-score']}>
                  {entry.correct}/{entry.total}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={styles.panel}>
        <h2>{t('copyReportTitle')}</h2>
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
          <Button variant="primary" onClick={() => void copy(reportText)}>
            {isCopied ? t('copied') : t('copyReport')}
          </Button>
        </div>
        {evaluation.missed.length > 0 && (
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
          {reportText}
        </pre>
      </section>

      <details className={styles['details-block']}>
        <summary>{t('allThemesTitle', { count: evaluation.themes.length })}</summary>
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
