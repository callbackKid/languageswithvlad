import { type Language } from '@/shared/config';
import { triggersFrenchElision } from '@/shared/lib/french';
import { grade } from '@/shared/lib/grade';

export type QuizResult = 'ok' | 'bad' | 'accent' | 'article';

// A noun typed without its leading article is treated as a near miss rather than a mistake.
const ARTICLE =
  /^(?:(?:le|la|les|un|une|des|der|die|das|ein|eine|el|los|las|una|o|a|os|as|um|uma|il|lo|i|gli|uno)\s+|(?:l|un)['’]\s*)/i;

/** Equivalent definite ↔ indefinite French forms of the same gender and number
    (le paquet ↔ un paquet, la table ↔ une table, les enfants ↔ des enfants,
    l'ami ↔ un ami / une ami, un ami ↔ l'ami). Wrong gender stays rejected. */
const frenchArticleAlternates = (answer: string): string[] => {
  const trimmed = answer.trim();
  const elided = trimmed.match(/^l['’]\s*(.+)$/i);

  if (elided?.[1]) {
    const rest = elided[1];

    return [`un ${rest}`, `une ${rest}`];
  }

  const match = trimmed.match(/^(le|la|les|un|une|des)\s+(.+)$/i);

  if (!match?.[1] || !match[2]) {
    return [];
  }

  const article = match[1].toLowerCase();
  const rest = match[2];

  if (article === 'le') {
    return [`un ${rest}`];
  }

  if (article === 'la') {
    return [`une ${rest}`];
  }

  if (article === 'les') {
    return [`des ${rest}`];
  }

  if (article === 'des') {
    return [`les ${rest}`];
  }

  if (article === 'un') {
    return [triggersFrenchElision(rest) ? `l'${rest}` : `le ${rest}`];
  }

  return [triggersFrenchElision(rest) ? `l'${rest}` : `la ${rest}`];
};

/** Grades a typed vocabulary answer. When typing a French noun from its translation
    (allowAlternateArticle = true), both the definite and indefinite article of the same gender
    and number are accepted; dictation keeps the exact spoken article. */
export const gradeWord = (
  typed: string,
  answer: string,
  language: Language,
  allowAlternateArticle = true
): QuizResult | null => {
  const candidates =
    language === 'fr' && allowAlternateArticle
      ? [answer, ...frenchArticleAlternates(answer)]
      : [answer];
  const results = candidates.map((candidate) => grade(typed, candidate));

  if (results[0] === 'empty') {
    return null;
  }

  if (results.includes('ok')) {
    return 'ok';
  }

  if (results.includes('accent')) {
    return 'accent';
  }

  const bare = answer.replace(ARTICLE, '');

  return bare !== answer && grade(typed, bare) !== 'bad' ? 'article' : 'bad';
};
