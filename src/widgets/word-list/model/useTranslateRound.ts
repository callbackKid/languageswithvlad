import { useEffect, useRef, useState } from 'react';

import { keyWordsFirst } from '@/entities/lesson';
import { type Word, recordWord } from '@/entities/word';
import { api, ApiError } from '@/shared/api';
import { getSettings } from '@/shared/config';
import { common, translator } from '@/shared/i18n';
import { shuffle } from '@/shared/lib/util';

import { type WordMark, compareTranslation } from './translateCompare';
import {
  type TranslateItem,
  normalizeTranslateItems,
  normalizeTranslationVerdict,
} from './translateNormalize';

const SAMPLE_LIMIT = 24;

export type AttemptState = {
  marks: WordMark[];
  tip: string;
  failedTries: number;
};

// Loads a round of sentences to translate and manages checking, hints and progress for each one.
export const useTranslateRound = (words: Word[], onRoundEnd?: () => void) => {
  const startingWords = useRef(words).current;
  const language = startingWords[0]?.language ?? 'fr';

  const [items, setItems] = useState<TranslateItem[] | null>(null);
  const [error, setError] = useState('');
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [attempt, setAttempt] = useState<AttemptState | null>(null);
  const [checkError, setCheckError] = useState('');
  const [isChecking, setChecking] = useState(false);
  const [isSolved, setSolved] = useState(false);
  const [isRevealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);

  const recordedIndex = useRef(-1);
  const checkRequest = useRef(0);
  const isAlive = useRef(true);
  const latestRoundEnd = useRef(onRoundEnd);

  const item = items?.[index];
  const isOver = !!items?.length && index >= items.length;
  const isLocked = isSolved || isRevealed;

  useEffect(() => {
    latestRoundEnd.current = onRoundEnd;
  }, [onRoundEnd]);

  useEffect(() => {
    if (isOver) {
      latestRoundEnd.current?.();
    }
  }, [isOver]);

  useEffect(() => {
    isAlive.current = true;
    const sample = keyWordsFirst(shuffle(startingWords))
      .slice(0, SAMPLE_LIMIT)
      .map((word) => ({ fr: word.fr, ru: word.ru }));
    void api
      .translateSentences(sample, language, getSettings().levels[language])
      .then((response) => {
        if (isAlive.current) {
          setItems(normalizeTranslateItems(response));
        }
      })
      .catch((failure: unknown) => {
        if (isAlive.current) {
          setError(
            failure instanceof ApiError ? failure.message : translator(common).t('unreadable')
          );
        }
      });
    return () => {
      isAlive.current = false;
    };
  }, [language, startingWords]);

  const recordOnce = (currentItem: TranslateItem, right: boolean) => {
    if (recordedIndex.current === index) {
      return;
    }
    recordedIndex.current = index;
    const word = startingWords.find((candidate) => candidate.fr === currentItem.word);
    if (word) {
      recordWord(word, right);
    }
  };

  const markSolved = (currentItem: TranslateItem) => {
    recordOnce(currentItem, true);
    setScore((previous) => previous + 1);
    setSolved(true);
    setAttempt(null);
    setCheckError('');
  };

  const check = async () => {
    const trimmed = answer.trim();
    if (!item || !trimmed || isLocked || isChecking) {
      return;
    }
    setCheckError('');
    const local = compareTranslation(trimmed, item.accepted);
    if (local.isCorrect) {
      markSolved(item);
      return;
    }
    const requestId = ++checkRequest.current;
    setChecking(true);
    try {
      const response = await api.checkTranslation({
        source: item.source,
        accepted: item.accepted,
        answer: trimmed,
        language,
        level: getSettings().levels[language],
      });
      if (!isAlive.current || checkRequest.current !== requestId) {
        return;
      }
      const verdict = normalizeTranslationVerdict(response);
      if (verdict.isCorrect) {
        markSolved(item);
        return;
      }
      recordOnce(item, false);
      const comparison = verdict.corrected
        ? compareTranslation(trimmed, [verdict.corrected])
        : local;
      setAttempt((previous) => ({
        marks: comparison.marks,
        tip: verdict.tip,
        failedTries: (previous?.failedTries ?? 0) + 1,
      }));
    } catch (failure) {
      if (!isAlive.current || checkRequest.current !== requestId) {
        return;
      }
      setCheckError(
        failure instanceof ApiError ? failure.message : translator(common).t('unreadable')
      );
      setAttempt((previous) => ({
        marks: local.marks,
        tip: '',
        failedTries: (previous?.failedTries ?? 0) + 1,
      }));
    } finally {
      if (isAlive.current && checkRequest.current === requestId) {
        setChecking(false);
      }
    }
  };

  const showAnswer = () => {
    if (!item || isLocked || isChecking) {
      return;
    }
    checkRequest.current++;
    recordOnce(item, false);
    setRevealed(true);
    setCheckError('');
  };

  const next = () => {
    checkRequest.current++;
    setIndex((previous) => previous + 1);
    setAnswer('');
    setAttempt(null);
    setCheckError('');
    setChecking(false);
    setSolved(false);
    setRevealed(false);
  };

  return {
    language,
    items,
    item,
    index,
    error,
    answer,
    setAnswer,
    attempt,
    checkError,
    isChecking,
    isSolved,
    isRevealed,
    isLocked,
    score,
    check,
    showAnswer,
    next,
  };
};
