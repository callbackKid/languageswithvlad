import { shuffle } from '@/shared/lib/util';

import { themesForKind } from './themes';
import {
  type AnswerValue,
  type EstimatedLevel,
  type LevelScore,
  type MissedItem,
  type OptionIndex,
  type SessionItem,
  type TestEvaluation,
  type TestKind,
  type TestLevel,
  type TestQuestion,
  type ThemeId,
  type ThemeScore,
  TEST_LEVELS,
} from './types';

/* Pure session builder, CEFR level estimation, weak-theme ranking, and copyable report
   formatting for the French A1–B1 diagnostic tests. */

// Band accuracy at or above this share counts as mastered (11 of 15 ≈ 73.3%, 12 of 15 = 80%).
const MASTERY_THRESHOLD = 0.73;
// Band accuracy at or above this share counts as emerging toward the level (8 of 15 ≈ 53.3%).
const EMERGING_THRESHOLD = 0.53;
// Minimum A1 accuracy required to award A2/A2+ so isolated guessing cannot jump bands.
const A1_FLOOR_FOR_A2 = 0.6;
// Minimum A1 accuracy required to award B1 while tolerating a couple of careless slips.
const A1_FLOOR_FOR_B1 = 0.66;
// A 3-question theme with at most this many right answers is flagged as weak to revisit.
const WEAK_THEME_MAX_RIGHT = 1;

const OPTION_INDICES: readonly [OptionIndex, OptionIndex, OptionIndex, OptionIndex] = [0, 1, 2, 3];
const LEVEL_RANK: Record<TestLevel, number> = { A1: 0, A2: 1, B1: 2 };

export const buildSessionItems = (bank: readonly TestQuestion[]): SessionItem[] =>
  shuffle(bank).map((question) => {
    const shuffled = shuffle(OPTION_INDICES);
    const optionOrder: [OptionIndex, OptionIndex, OptionIndex, OptionIndex] = [
      shuffled[0] ?? 0,
      shuffled[1] ?? 1,
      shuffled[2] ?? 2,
      shuffled[3] ?? 3,
    ];

    return { questionId: question.id, optionOrder };
  });

const share = (correct: number, total: number): number => (total > 0 ? correct / total : 0);

export const estimateCefrLevel = (
  a1Share: number,
  a2Share: number,
  b1Share: number
): EstimatedLevel => {
  if (b1Share >= MASTERY_THRESHOLD && a2Share >= MASTERY_THRESHOLD && a1Share >= A1_FLOOR_FOR_B1) {
    return 'B1';
  }

  if (a2Share >= MASTERY_THRESHOLD && a1Share >= A1_FLOOR_FOR_A2) {
    return b1Share >= EMERGING_THRESHOLD ? 'A2+' : 'A2';
  }

  if (a1Share >= MASTERY_THRESHOLD) {
    return a2Share >= EMERGING_THRESHOLD ? 'A1+' : 'A1';
  }

  if (a1Share >= EMERGING_THRESHOLD) {
    return 'A1-start';
  }

  return 'pre-A1';
};

export const evaluateTest = (
  kind: TestKind,
  bank: readonly TestQuestion[],
  answers: Record<string, AnswerValue>
): TestEvaluation => {
  let correct = 0;
  let wrong = 0;
  let dontKnow = 0;
  const missed: MissedItem[] = [];

  const levelTotals: Record<TestLevel, { correct: number; total: number; dontKnow: number }> = {
    A1: { correct: 0, total: 0, dontKnow: 0 },
    A2: { correct: 0, total: 0, dontKnow: 0 },
    B1: { correct: 0, total: 0, dontKnow: 0 },
  };
  const themeTotals = new Map<
    ThemeId,
    { level: TestLevel; correct: number; wrong: number; total: number; dontKnow: number }
  >();

  for (const meta of themesForKind(kind)) {
    themeTotals.set(meta.id, { level: meta.level, correct: 0, wrong: 0, total: 0, dontKnow: 0 });
  }

  for (const question of bank) {
    const chosen: AnswerValue = Object.prototype.hasOwnProperty.call(answers, question.id)
      ? (answers[question.id] ?? null)
      : null;
    const isRight = chosen === question.answer;
    const isDontKnow = chosen === null;

    const levelBucket = levelTotals[question.level];
    levelBucket.total += 1;
    const themeBucket = themeTotals.get(question.theme);

    if (themeBucket) {
      themeBucket.total += 1;
    }

    if (isRight) {
      correct += 1;
      levelBucket.correct += 1;

      if (themeBucket) {
        themeBucket.correct += 1;
      }
    } else {
      if (isDontKnow) {
        dontKnow += 1;
        levelBucket.dontKnow += 1;

        if (themeBucket) {
          themeBucket.dontKnow += 1;
        }
      } else {
        wrong += 1;

        if (themeBucket) {
          themeBucket.wrong += 1;
        }
      }

      missed.push({ question, chosen });
    }
  }

  const levels: LevelScore[] = TEST_LEVELS.filter((level) => levelTotals[level].total > 0).map(
    (level) => {
      const bucket = levelTotals[level];

      return {
        level,
        correct: bucket.correct,
        total: bucket.total,
        dontKnow: bucket.dontKnow,
        percent: Math.round(share(bucket.correct, bucket.total) * 100),
      };
    }
  );

  const a1Share = share(levelTotals.A1.correct, levelTotals.A1.total);
  const a2Share = share(levelTotals.A2.correct, levelTotals.A2.total);
  const b1Share = share(levelTotals.B1.correct, levelTotals.B1.total);
  let estimatedLevel: EstimatedLevel;

  if (levelTotals.A1.total === 0 && levelTotals.A2.total > 0 && levelTotals.B1.total === 0) {
    if (a2Share >= MASTERY_THRESHOLD) {
      estimatedLevel = 'A2';
    } else if (a2Share >= EMERGING_THRESHOLD) {
      estimatedLevel = 'A1+';
    } else {
      estimatedLevel = 'A1';
    }
  } else {
    estimatedLevel = estimateCefrLevel(a1Share, a2Share, b1Share);
  }

  const themes: ThemeScore[] = Array.from(themeTotals.entries()).map(([theme, bucket]) => {
    const weakMaxRight = bucket.total <= 2 ? 0 : WEAK_THEME_MAX_RIGHT;
    const weak = bucket.total > 0 && bucket.correct <= weakMaxRight;
    const borderline = !weak && bucket.correct < bucket.total;

    return {
      theme,
      level: bucket.level,
      correct: bucket.correct,
      wrong: bucket.wrong,
      total: bucket.total,
      dontKnow: bucket.dontKnow,
      weak,
      borderline,
    };
  });

  // Foundational A1 gaps first, then A2, then B1; within each level, lowest score first.
  const weakThemes = themes
    .filter((entry) => entry.weak)
    .sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level] || a.correct - b.correct);
  const borderlineThemes = themes
    .filter((entry) => entry.borderline)
    .sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level]);
  const solidThemes = themes
    .filter((entry) => !entry.weak && !entry.borderline)
    .sort((a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level]);

  // Order missed items by level (A1 → A2 → B1) so review builds from basics upward.
  missed.sort((a, b) => LEVEL_RANK[a.question.level] - LEVEL_RANK[b.question.level]);

  return {
    kind,
    estimatedLevel,
    correct,
    wrong,
    dontKnow,
    total: bank.length,
    percent: Math.round(share(correct, bank.length) * 100),
    levels,
    themes,
    weakThemes,
    borderlineThemes,
    solidThemes,
    missed,
  };
};

export type ReportLabels = {
  heading: string;
  studentPrefix: string;
  datePrefix: string;
  kindTitle: (kind: TestKind) => string;
  levelLabel: (level: EstimatedLevel) => string;
  scoreSummary: (
    correct: number,
    total: number,
    percent: number,
    wrong: number,
    dontKnow: number
  ) => string;
  byLevelPrefix: string;
  weakThemesHeading: string;
  noWeakThemes: string;
  borderlineThemesHeading: string;
  solidThemesHeading: string;
  themeBreakdown: (correct: number, total: number, wrong: number, dontKnow: number) => string;
  mistakesHeading: (count: number) => string;
  dontKnowLabel: string;
  correctAnswerTag: (answer: string) => string;
  themeName: (theme: ThemeId) => string;
};

export const formatDiagnosticReport = ({
  evaluations,
  studentName,
  dateLabel,
  labels,
  includeMistakes = true,
}: {
  evaluations: readonly TestEvaluation[];
  studentName?: string;
  dateLabel: string;
  labels: ReportLabels;
  includeMistakes?: boolean;
}): string => {
  const lines: string[] = [labels.heading];
  const trimmedName = studentName?.trim() ?? '';

  if (trimmedName) {
    lines.push(`${labels.studentPrefix} ${trimmedName}`);
  }

  lines.push(`${labels.datePrefix} ${dateLabel}`);

  for (const evaluation of evaluations) {
    lines.push('');
    lines.push(
      `=== ${labels.kindTitle(evaluation.kind)}: ${labels.levelLabel(evaluation.estimatedLevel)} ===`
    );
    lines.push(
      labels.scoreSummary(
        evaluation.correct,
        evaluation.total,
        evaluation.percent,
        evaluation.wrong,
        evaluation.dontKnow
      )
    );

    if (evaluation.levels.length > 1) {
      const bandParts = evaluation.levels.map(
        (entry) => `${entry.level}: ${entry.correct}/${entry.total} (${entry.percent}%)`
      );
      lines.push(`${labels.byLevelPrefix} ${bandParts.join(' · ')}`);
    }

    lines.push('');

    if (evaluation.weakThemes.length) {
      lines.push(labels.weakThemesHeading);

      for (const theme of evaluation.weakThemes) {
        lines.push(
          `  - [${theme.level}] ${labels.themeName(theme.theme)} — ${labels.themeBreakdown(
            theme.correct,
            theme.total,
            theme.wrong,
            theme.dontKnow
          )}`
        );
      }
    } else {
      lines.push(labels.noWeakThemes);
    }

    if (evaluation.borderlineThemes.length) {
      lines.push('');
      lines.push(labels.borderlineThemesHeading);

      for (const theme of evaluation.borderlineThemes) {
        lines.push(
          `  - [${theme.level}] ${labels.themeName(theme.theme)} — ${labels.themeBreakdown(
            theme.correct,
            theme.total,
            theme.wrong,
            theme.dontKnow
          )}`
        );
      }
    }

    if (evaluation.solidThemes.length) {
      lines.push('');
      lines.push(labels.solidThemesHeading);

      for (const theme of evaluation.solidThemes) {
        lines.push(`  - [${theme.level}] ${labels.themeName(theme.theme)}`);
      }
    }

    if (includeMistakes && evaluation.missed.length) {
      lines.push('');
      lines.push(labels.mistakesHeading(evaluation.missed.length));

      for (const item of evaluation.missed) {
        const chosenText =
          item.chosen === null ? labels.dontKnowLabel : item.question.options[item.chosen];
        const rightText = item.question.options[item.question.answer];
        lines.push(
          `  - [${item.question.level} · ${labels.themeName(item.question.theme)}] ${item.question.prompt} → ${chosenText} (${labels.correctAnswerTag(rightText)})`
        );
      }
    }
  }

  return lines.join('\n');
};
