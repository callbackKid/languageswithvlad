import { type PhotoItem, photoItem } from '@/entities/word';
import { asLanguage, asUiLanguage, type Language } from '@/shared/config';
import { type UiLanguage } from '@/shared/i18n';
import { asArray, asObject, asTexts } from '@/shared/lib/json';

export interface PhotoTranslation {
  language: Language;
  translatedTo: UiLanguage;
  original: string[];
  translation: string[];
  at: number;
}

// Normalizes a photo translation response or saved value; null when no readable text was found.
export const normalizePhotoTranslation = (
  raw: unknown,
  fallbackTarget: UiLanguage
): PhotoTranslation | null => {
  const data = asObject(raw);
  const original = asTexts(data.original);
  const translation = asTexts(data.translation);
  if (!original.length && !translation.length) {
    return null;
  }
  const at = typeof data.at === 'number' ? data.at : Date.now();
  return {
    language: asLanguage(data.language),
    translatedTo: asUiLanguage(data.translatedTo) ?? fallbackTarget,
    original,
    translation,
    at,
  };
};

// The underlined words Claude read on a photo, all in the book's language.
export const normalizePhoto = (raw: unknown): PhotoItem[] => {
  const data = asObject(raw);
  const language = asLanguage(data.language);
  return asArray(data.items)
    .map((item) => photoItem(item, language))
    .filter((item) => item.fr);
};

// The words of several photos as one list, in photo order; a word marked on two pages comes once.
export const mergePhotoItems = (scans: PhotoItem[][]): PhotoItem[] => {
  const seen = new Set<string>();
  return scans.flat().filter((item) => {
    const key = `${item.language ?? 'fr'}:${(item.base || item.fr).toLowerCase()}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
};
