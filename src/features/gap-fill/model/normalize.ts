import { asArray, asObject } from '@/shared/lib/json';
import { asText, normalizeWordText, shuffle } from '@/shared/lib/util';

import { type GapItem } from './types';

export const normalizeGaps = (raw: unknown): GapItem[] => {
  const items = asArray(raw)
    .map(asObject)
    .map((item) => {
      const answer = asText(item.answer);

      if (!answer) {
        return null;
      }

      const normalizedAnswer = normalizeWordText(answer);
      const seen = new Set<string>([normalizedAnswer]);
      const wrongOptions: string[] = [];

      for (const option of asArray(item.options).map(asText)) {
        const key = normalizeWordText(option);

        if (key && !seen.has(key)) {
          seen.add(key);
          wrongOptions.push(option);
        }

        if (wrongOptions.length === 3) {
          break;
        }
      }

      return {
        before: typeof item.before === 'string' ? item.before : '',
        after: typeof item.after === 'string' ? item.after : '',
        answer,
        word: asText(item.word),
        ru: asText(item.ru),
        choices: shuffle([answer, ...wrongOptions]),
        why: asText(item.why),
      };
    })
    .filter((item): item is GapItem => !!item);

  if (!items.length) {
    throw new Error('empty');
  }

  return items;
};
