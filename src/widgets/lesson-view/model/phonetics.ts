import { type LessonPhonetics, normalizePhonetics } from '@/entities/lesson';
import { loadChecked } from '@/shared/lib/storage';

export const phoneticsKey = (hash: string, explainIn: string) => `phonetics:${hash}:${explainIn}`;

export const readPhonetics = (key: string): LessonPhonetics | null => {
  return loadChecked(key, (raw) => {
    try {
      return normalizePhonetics(raw);
    } catch {
      return null;
    }
  });
};
