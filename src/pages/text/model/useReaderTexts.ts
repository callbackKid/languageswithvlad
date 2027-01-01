import { useEffect, useRef, useState } from 'react';

import { normalizeWordCard } from '@/entities/word';
import { CARD_EVENT, cardNote } from '@/features/look-up-word';
import { api, ApiError } from '@/shared/api';
import { type Language, getSettings } from '@/shared/config';
import { translator } from '@/shared/i18n';
import { asObject } from '@/shared/lib/json';
import { asList, load, save } from '@/shared/lib/storage';

import { reader } from '../i18n/reader';
import { normalizeReaderText, normalizeStudy, normalizeTranslation } from './normalize';
import { type ReaderText } from './types';

const STORAGE_KEY = 'reader:texts';
// Keep in step with MAX_TEXT_LENGTH in api/text.ts.
export const MAX_TEXT_LENGTH = 8000;
// The oldest texts are dropped beyond this many, so storage doesn't fill up.
const MAX_TEXTS = 20;
// what the word menu calls the words it explains from this page's text
export const WORD_SOURCE = 'reader:';

export type Busy = 'idle' | 'loading' | 'error';

const firstWords = (text: string) => {
  const line = text.trim().split('\n')[0] ?? '';

  return line.length > 60 ? line.slice(0, 57).trimEnd() + '…' : line;
};

export const useReaderTexts = () => {
  const [texts, setTexts] = useState<ReaderText[]>(() =>
    asList(load(STORAGE_KEY), normalizeReaderText)
  );
  const [currentId, setCurrentId] = useState<string | null>(() => texts[0]?.id ?? null);
  const viewVersion = useRef(0);
  const [draft, setDraft] = useState('');
  const [translating, setTranslating] = useState<Busy>('idle');
  const [studying, setStudying] = useState<Busy>('idle');
  const [error, setError] = useState('');
  const [showTranslation, setShowTranslation] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  const current = texts.find((entry) => entry.id === currentId) ?? null;
  // until Claude has read the text, guess the first language the student learns
  const language: Language = current?.language ?? getSettings().studying[0] ?? 'fr';

  // saved whenever the list changes, so answers that arrive together never overwrite each other
  useEffect(() => {
    save(STORAGE_KEY, texts);
  }, [texts]);

  useEffect(
    () => () => {
      viewVersion.current++;
    },
    []
  );

  // every word the menu explains from this text joins its list; asked again, it moves to the top
  useEffect(() => {
    const onCard = (event: Event) => {
      const { source, card: rawCard } = asObject(
        event instanceof CustomEvent ? event.detail : null
      );
      const card = normalizeWordCard(rawCard, '');

      if (typeof source !== 'string' || !source.startsWith(WORD_SOURCE) || !card) {
        return;
      }

      const textId = source.slice(WORD_SOURCE.length);
      setTexts((previous) =>
        previous.map((entry) =>
          entry.id === textId
            ? {
                ...entry,
                notes: [
                  cardNote(card),
                  ...entry.notes.filter((note) => note.fr.toLowerCase() !== card.fr.toLowerCase()),
                ],
                language: card.language,
              }
            : entry
        )
      );
    };

    window.addEventListener(CARD_EVENT, onCard);

    return () => window.removeEventListener(CARD_EVENT, onCard);
  }, []);

  const patch = (id: string, change: (entry: ReaderText) => Partial<ReaderText>) =>
    setTexts((previous) =>
      previous.map((entry) => (entry.id === id ? { ...entry, ...change(entry) } : entry))
    );

  const open = (id: string | null) => {
    viewVersion.current++;
    setCurrentId(id);
    setError('');
    setTranslating('idle');
    setStudying('idle');
  };

  const failure = (problem: unknown, fallback: 'translateFailed' | 'studyFailed') =>
    setError(problem instanceof ApiError ? problem.message : translator(reader).t(fallback));

  const addText = () => {
    const text = draft.trim();

    if (!text) {
      return;
    }

    if (text.length > MAX_TEXT_LENGTH) {
      setError(translator(reader).t('tooLong', { count: MAX_TEXT_LENGTH }));

      return;
    }

    const entry: ReaderText = {
      id: Date.now().toString(36),
      title: firstWords(text),
      text,
      at: Date.now(),
      notes: [],
    };
    setTexts([entry, ...texts].slice(0, MAX_TEXTS));
    setDraft('');
    open(entry.id);
  };

  const removeCurrent = () => {
    setDeleting(null);

    if (!current) {
      return;
    }

    const next = texts.filter((entry) => entry.id !== current.id);
    setTexts(next);
    open(next[0]?.id ?? null);
  };

  const translate = async () => {
    if (!current) {
      return;
    }

    const version = viewVersion.current;
    setTranslating('loading');
    setError('');

    try {
      const translated = normalizeTranslation(await api.translate(current.text));
      // the text's language, known from now on if nothing told it before (its lang, its 🔊)
      patch(current.id, (entry) => ({
        translation: translated.paragraphs,
        ...(!entry.language && translated.language && { language: translated.language }),
      }));

      if (version !== viewVersion.current) {
        return;
      }

      setShowTranslation(true);
      setTranslating('idle');
    } catch (problem) {
      if (version !== viewVersion.current) {
        return;
      }

      setTranslating('error');
      failure(problem, 'translateFailed');
    }
  };

  const study = async () => {
    if (!current) {
      return;
    }

    const version = viewVersion.current;
    setStudying('loading');
    setError('');

    try {
      const result = normalizeStudy(await api.study(current.text, getSettings().levels));
      patch(current.id, (entry) => ({
        study: result.study,
        language: result.language,
        title: result.study.title || entry.title,
      }));

      if (version !== viewVersion.current) {
        return;
      }

      setStudying('idle');
    } catch (problem) {
      if (version !== viewVersion.current) {
        return;
      }

      setStudying('error');
      failure(problem, 'studyFailed');
    }
  };

  return {
    texts,
    currentId,
    current,
    language,
    draft,
    translating,
    studying,
    error,
    showTranslation,
    deleting,
    setDraft,
    setError,
    setShowTranslation,
    setDeleting,
    open,
    addText,
    removeCurrent,
    translate,
    study,
  };
};
