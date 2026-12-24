import { asArray, asObject } from '@/shared/lib/json';
import { asText, shuffle } from '@/shared/lib/util';

export type PhraseItem = {
  sentence: string;
  tokens: string[];
  ru: string;
  word: string;
};

export type PhraseToken = {
  id: string;
  text: string;
};

export type ChipZone = 'answer' | 'bank';

export type DropTarget = {
  zone: ChipZone;
  index: number;
};

// Edge punctuation stripped from individual tiles so punctuation doesn't give away word order.
const EDGE_PUNCTUATION = /^[.,!?;:«»"“”()[\]—–-]+|[.,!?;:«»"“”()[\]—–-]+$/g;
const MIN_TOKENS = 2;
const MAX_SHUFFLE_TRIES = 8;

const cleanTile = (raw: string): string => raw.trim().replace(EDGE_PUNCTUATION, '').trim();

const normalizeTile = (text: string): string =>
  text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘`ʼ]/g, "'")
    .trim();

/** Validates Claude's phrase-builder JSON array into clean items; falls back to splitting
    sentence on whitespace when words is absent, and drops unusable entries. */
export const normalizePhrases = (raw: unknown): PhraseItem[] => {
  const items = asArray(raw)
    .map(asObject)
    .map((item) => {
      const sentence = asText(item.sentence);
      const ru = asText(item.ru);

      if (!sentence || !ru) {
        return null;
      }

      const rawWords = asArray(item.words).map(asText).map(cleanTile).filter(Boolean);
      const tokens =
        rawWords.length >= MIN_TOKENS
          ? rawWords
          : sentence.split(/\s+/).map(cleanTile).filter(Boolean);

      if (tokens.length < MIN_TOKENS) {
        return null;
      }

      return {
        sentence,
        tokens,
        ru,
        word: asText(item.word),
      };
    })
    .filter((item): item is PhraseItem => !!item);

  if (!items.length) {
    throw new Error('empty');
  }

  return items;
};

/** Turns a phrase's ordered words into uniquely keyed tiles in a shuffled order that does not
    already match the answer (whenever at least two distinct tiles exist). */
export const shuffleTokens = (tokens: string[]): PhraseToken[] => {
  const base: PhraseToken[] = tokens.map((text, index) => ({ id: `t${index}`, text }));
  const unique = new Set(tokens.map(normalizeTile));

  if (unique.size < 2) {
    return base;
  }

  const sameOrder = (candidate: PhraseToken[]) =>
    candidate.every(
      (tile, index) => normalizeTile(tile.text) === normalizeTile(tokens[index] ?? '')
    );

  for (let attempt = 0; attempt < MAX_SHUFFLE_TRIES; attempt++) {
    const mixed = shuffle(base);

    if (!sameOrder(mixed)) {
      return mixed;
    }
  }

  // Deterministic fallback if random shuffles all matched: rotate by one slot.
  return [...base.slice(1), base[0]].filter((tile): tile is PhraseToken => !!tile);
};

export type PhraseCheck = {
  ok: boolean;
  statuses: ('ok' | 'bad')[];
};

/** Checks the placed tiles against the expected phrase order, returning per-tile statuses so the
    student sees which positions are right (green) and which need moving (red). */
export const checkPhraseOrder = (placed: PhraseToken[], expected: string[]): PhraseCheck => {
  const statuses = placed.map((tile, index) => {
    const target = expected[index];

    return target !== undefined && normalizeTile(tile.text) === normalizeTile(target)
      ? 'ok'
      : 'bad';
  });
  const ok = placed.length === expected.length && statuses.every((status) => status === 'ok');

  return { ok, statuses };
};

export type PhraseLists = {
  placed: PhraseToken[];
  bank: PhraseToken[];
};

// Pure state update for moving or reordering a chip between the word bank and the answer zone.
export const moveChip = (
  lists: PhraseLists,
  chipId: string,
  fromZone: ChipZone,
  target: DropTarget
): PhraseLists => {
  const sourceList = fromZone === 'answer' ? lists.placed : lists.bank;
  const sourceIndex = sourceList.findIndex((item) => item.id === chipId);
  const chip = sourceList[sourceIndex];

  if (!chip) {
    return lists;
  }

  const nextPlaced = lists.placed.filter((item) => item.id !== chipId);
  const nextBank = lists.bank.filter((item) => item.id !== chipId);

  if (target.zone === 'bank') {
    const clamped = Math.max(0, Math.min(target.index, nextBank.length));
    nextBank.splice(clamped, 0, chip);

    return { placed: nextPlaced, bank: nextBank };
  }

  let insertAt = target.index;

  if (fromZone === 'answer' && sourceIndex < insertAt) {
    insertAt -= 1;
  }

  const clamped = Math.max(0, Math.min(insertAt, nextPlaced.length));
  nextPlaced.splice(clamped, 0, chip);

  return { placed: nextPlaced, bank: nextBank };
};
