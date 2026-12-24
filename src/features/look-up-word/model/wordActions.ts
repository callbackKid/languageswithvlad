/* The menu on a selected word: which selections it opens for, the sentence sent with the word,
   the cards Claude already wrote (kept on this device, so the same word in the same sentence is
   never asked twice), and the line a card adds to a lesson in the document. */

import { type PhotoItem, type Word, type WordCard, normalizeWordCard } from '@/entities/word';
import { type Language, LANGUAGES } from '@/shared/config';
import { type UiLanguage } from '@/shared/i18n';
import { asObject, isObject } from '@/shared/lib/json';
import { asFields, load, save } from '@/shared/lib/storage';
import { hash } from '@/shared/lib/util';

// the server takes up to 200 characters (MAX_SELECTION_LENGTH in api/text.ts): a phrase, not a paragraph
export const MAX_SELECTION_LENGTH = 200;
// the server takes up to 600 (MAX_CONTEXT_LENGTH in api/text.ts)
const MAX_CONTEXT_LENGTH = 500;
const CARDS_KEY = 'words:cards';
// The oldest cards are dropped beyond this many, so storage doesn't fill up.
const MAX_CARDS = 150;

// Keep in step with the width in the WordActions stylesheet.
const MENU_WIDTH = 380;
// Space between the menu and the edges of the window or the selected text, in pixels.
const GAP = 8;

// Where the menu goes under something on the screen, kept inside the window, in page coordinates.
export const menuPlace = (box: DOMRect): { top: number; left: number } => {
  const left = Math.max(GAP, Math.min(box.left, window.innerWidth - MENU_WIDTH - GAP));

  return { top: box.bottom + window.scrollY + GAP, left: left + window.scrollX };
};

// The sentence of the paragraph that holds the selection; the paragraph's start when it spans several.
export const sentenceAround = (paragraph: string, selection: string): string => {
  const sentences = paragraph.split(/(?<=[.!?…»"])\s+/);
  const found = sentences.find((sentence) => sentence.includes(selection));

  return (found ?? paragraph).slice(0, MAX_CONTEXT_LENGTH);
};

// What was selected, on one line and without the punctuation around it; "" when it holds no letter.
export const cleanSelection = (raw: string): string => {
  const text = raw
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');

  return /\p{L}/u.test(text) && text.length <= MAX_SELECTION_LENGTH ? text : '';
};

// The language a lang attribute names, when it is one the app teaches (not Russian, not the interface's).
export const learnedLanguage = (lang: string | null | undefined): Language | null =>
  LANGUAGES.find((language) => language === lang?.toLowerCase()) ?? null;

type SavedCard = {
  card: unknown;
  at: number;
};
const legacyCardKey = (selection: string, context: string, translation: UiLanguage) =>
  hash(`${selection.toLowerCase()}|${context}`) + (translation === 'ru' ? '' : ':' + translation);

/** A card's key, by source language and translation language: French keeps its legacy unprefixed
    key so saved cards open without Claude, while other languages prefix their code to avoid
    homograph collisions (German "Gift" vs English "gift", French "partir" vs Spanish "partir"). */
export const cardKey = (
  selection: string,
  context: string,
  translation: UiLanguage,
  language: Language = 'fr'
) => {
  const base = legacyCardKey(selection, context, translation);

  return language === 'fr' ? base : `${language}:${base}`;
};

// The saved cards by key; an entry without its time is dropped (its card is checked when read).
const savedCards = (): Record<string, SavedCard> => {
  const entries = Object.entries(asObject(load(CARDS_KEY)));

  return Object.fromEntries(
    entries.flatMap(([key, entry]): [string, SavedCard][] => {
      if (!isObject(entry) || typeof entry.at !== 'number') {
        return [];
      }

      return [[key, { card: entry.card, at: entry.at }]];
    })
  );
};

export const readWordCard = (
  selection: string,
  context: string,
  translation: UiLanguage,
  language: Language = 'fr'
): WordCard | null => {
  const cards = savedCards();
  const saved = cards[cardKey(selection, context, translation, language)];

  if (saved) {
    return normalizeWordCard(saved.card, selection);
  }

  if (language !== 'fr') {
    const legacy = cards[legacyCardKey(selection, context, translation)];
    const card = legacy ? normalizeWordCard(legacy.card, selection) : null;

    if (card?.language === language) {
      return card;
    }
  }

  return null;
};

export const saveWordCard = (
  selection: string,
  context: string,
  card: WordCard,
  translation: UiLanguage,
  language: Language = 'fr'
): void => {
  const entries = Object.entries({
    ...savedCards(),
    [cardKey(selection, context, translation, language)]: { card, at: Date.now() },
  })
    .sort(([, a], [, b]) => b.at - a.at)
    .slice(0, MAX_CARDS);
  save(CARDS_KEY, Object.fromEntries(entries));
};

/** Opens the word menu on a word that wasn't selected: one clicked on the Text page, or typed in
    Look up a word. Its detail is a LookUp. */
export const LOOK_UP_EVENT = 'cahier:look-up';
/** Sent by the menu when it has a card for a word from a part of a page marked
    data-word-source="…" (the Text page keeps the words asked about). Its detail is a CardFound. */
export const CARD_EVENT = 'cahier:word-card';

export type LookUp = {
  text: string;
  context: string;
  language: Language;
  // where the menu goes on a wide screen, in page coordinates
  top: number;
  left: number;
  source: string | null;
};
export type CardFound = {
  card: WordCard;
  source: string;
};

export const lookUp = (detail: LookUp) =>
  window.dispatchEvent(new CustomEvent(LOOK_UP_EVENT, { detail }));

// A look-up from an event, checked: it comes from page code, but through the untyped DOM.
export const asLookUp = (raw: unknown): LookUp | null => {
  const fields = asFields(raw, {
    text: 'string',
    context: 'string',
    language: 'string',
    top: 'number',
    left: 'number',
  });
  const language = learnedLanguage(fields?.language);
  const text = cleanSelection(fields?.text ?? '');

  if (!fields || !language || !text) {
    return null;
  }

  const source = asObject(raw).source;

  return { ...fields, text, language, source: typeof source === 'string' ? source : null };
};

// The fields of a card that a list of explained words keeps (the Text page's saved notes).
export const cardNote = (card: WordCard): PhotoItem => ({
  fr: card.fr,
  context: card.context,
  ru: card.ru,
  base: card.base,
  kind: card.kind,
  tense: card.tense,
  explanation: card.explanation,
  language: card.language,
});

// "avoir raison — был прав (avait raison, imparfait, il)": one line of a lesson in the document.
export const docLine = (item: PhotoItem): string => {
  const notes = [item.base && item.base !== item.fr ? item.fr : '', item.tense]
    .filter(Boolean)
    .join(', ');

  return `${item.base || item.fr} — ${item.ru}${notes ? ` (${notes})` : ''}`;
};

// The card as a word for Words to learn: its dictionary form with that form's translation.
export const cardWord = (card: WordCard): Word => ({
  fr: card.base || card.fr,
  ru: card.baseRu,
  kind: card.kind,
  added: false,
  tr: '',
  language: card.language,
});
