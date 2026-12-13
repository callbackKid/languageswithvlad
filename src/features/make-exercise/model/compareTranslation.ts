export type WordStatus = 'ok' | 'accent' | 'bad' | 'missing' | 'neutral';

export type DiffToken = {
  text: string;
  status: WordStatus;
};

type IndexedWord = {
  raw: string;
  norm: string;
  stripped: string;
};

const normalizeToken = (token: string) =>
  token
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘`ʼ]/g, "'")
    .replace(/\p{Cf}/gu, '')
    .replace(/[^\p{L}\p{M}\p{N}'-]/gu, '');

const stripToken = (token: string) =>
  token
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/ß/g, 'ss');

// "allé(e)s" → allés, allées: expand optional parenthetical parts like grade.ts does.
const expandVariants = (answer: string): string[] => {
  const match = answer.match(/\(([^)]*)\)/);
  if (!match || match.index === undefined) {
    return [answer];
  }
  const before = answer.slice(0, match.index);
  const after = answer.slice(match.index + match[0].length);
  return [...expandVariants(before + after), ...expandVariants(before + match[1] + after)];
};

const toWords = (text: string): IndexedWord[] =>
  text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((raw) => {
      const norm = normalizeToken(raw);
      return { raw, norm, stripped: stripToken(norm) };
    });

const alignToTarget = (
  rawTokens: IndexedWord[],
  targetWords: IndexedWord[]
): { tokens: DiffToken[]; score: number; errors: number } => {
  // Keep indices of non-punctuation tokens so punctuation passes through as neutral.
  const studentIndices: number[] = [];
  const studentWords: IndexedWord[] = [];
  rawTokens.forEach((token, idx) => {
    if (token.norm) {
      studentIndices.push(idx);
      studentWords.push(token);
    }
  });

  const rows = studentWords.length;
  const cols = targetWords.length;
  const dp: number[][] = Array.from({ length: rows + 1 }, () =>
    Array.from({ length: cols + 1 }, () => 0)
  );

  const matchWeight = (student: IndexedWord, target: IndexedWord): number => {
    if (student.norm === target.norm) {
      return 3;
    }
    if (student.stripped === target.stripped) {
      return 2;
    }
    return 0;
  };

  for (let row = rows - 1; row >= 0; row--) {
    const currentRow = dp[row];
    const nextRow = dp[row + 1];
    const studentWord = studentWords[row];
    if (!currentRow || !nextRow || !studentWord) {
      continue;
    }
    for (let col = cols - 1; col >= 0; col--) {
      const targetWord = targetWords[col];
      const weight = targetWord ? matchWeight(studentWord, targetWord) : 0;
      const diag = weight ? weight + (nextRow[col + 1] ?? 0) : -1;
      const skipStudent = nextRow[col] ?? 0;
      const skipTarget = currentRow[col + 1] ?? 0;
      currentRow[col] = Math.max(diag, skipStudent, skipTarget);
    }
  }

  // Backtrack to collect matched (studentPos, targetPos, status) pairs in order.
  const matches: { studentPos: number; targetPos: number; status: 'ok' | 'accent' }[] = [];
  let row = 0;
  let col = 0;
  while (row < rows && col < cols) {
    const studentWord = studentWords[row];
    const targetWord = targetWords[col];
    const current = dp[row]?.[col] ?? 0;
    const weight = studentWord && targetWord ? matchWeight(studentWord, targetWord) : 0;
    if (weight && current === weight + (dp[row + 1]?.[col + 1] ?? 0)) {
      matches.push({ studentPos: row, targetPos: col, status: weight === 3 ? 'ok' : 'accent' });
      row++;
      col++;
    } else if ((dp[row + 1]?.[col] ?? 0) >= (dp[row]?.[col + 1] ?? 0)) {
      row++;
    } else {
      col++;
    }
  }

  const statuses: WordStatus[] = rawTokens.map((token) => (token.norm ? 'bad' : 'neutral'));
  for (const matched of matches) {
    const rawIdx = studentIndices[matched.studentPos];
    if (rawIdx !== undefined) {
      statuses[rawIdx] = matched.status;
    }
  }

  // Emit tokens in order, inserting a subtle "…" marker only for pure omissions
  // (missing target words with no substituted wrong word in that gap).
  const tokens: DiffToken[] = [];
  let missingCount = 0;
  let prevStudent = -1;
  let prevTarget = -1;
  let rawCursor = 0;

  const pushRawUntil = (limitExclusive: number) => {
    while (rawCursor < limitExclusive) {
      const raw = rawTokens[rawCursor];
      const status = statuses[rawCursor];
      if (raw && status) {
        tokens.push({ text: raw.raw, status });
      }
      rawCursor++;
    }
  };

  for (const matched of matches) {
    const rawIdx = studentIndices[matched.studentPos] ?? rawTokens.length;
    const hadWrongInGap = matched.studentPos - prevStudent > 1;
    const missedInGap = matched.targetPos - prevTarget - 1;
    if (missedInGap > 0 && !hadWrongInGap) {
      pushRawUntil(rawIdx);
      tokens.push({ text: '…', status: 'missing' });
      missingCount += missedInGap;
    }
    pushRawUntil(rawIdx + 1);
    prevStudent = matched.studentPos;
    prevTarget = matched.targetPos;
  }

  // Trailing words after the last match
  const hadTrailingWrong = rows - 1 - prevStudent > 0;
  const trailingMissed = cols - 1 - prevTarget;
  pushRawUntil(rawTokens.length);
  if (trailingMissed > 0 && !hadTrailingWrong) {
    tokens.push({ text: '…', status: 'missing' });
    missingCount += trailingMissed;
  }

  const badCount = statuses.filter((status) => status === 'bad').length;
  return {
    tokens,
    score: dp[0]?.[0] ?? 0,
    errors: badCount + missingCount,
  };
};

/** Word-by-word comparison of a student's translation against the closest accepted answer:
    green for matching words, amber for accent-only differences, red for wrong/extra words,
    and "…" where words were left out. */
export const compareTranslation = (input: string, answers: string[]): DiffToken[] => {
  const rawTokens = toWords(input);
  if (!rawTokens.length) {
    return [];
  }
  const candidates = answers
    .flatMap(expandVariants)
    .map((variant) => toWords(variant).filter((word) => word.norm));
  let best: { tokens: DiffToken[]; score: number; errors: number } | null = null;
  for (const target of candidates) {
    if (!target.length) {
      continue;
    }
    const candidate = alignToTarget(rawTokens, target);
    if (
      !best ||
      candidate.score > best.score ||
      (candidate.score === best.score && candidate.errors < best.errors)
    ) {
      best = candidate;
    }
  }
  return best?.tokens ?? rawTokens.map((token) => ({ text: token.raw, status: 'bad' }));
};
