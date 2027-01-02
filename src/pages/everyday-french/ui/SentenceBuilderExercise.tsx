import { RotateCcw } from 'lucide-react';
import { type FC, useEffect, useState } from 'react';

import { useTranslationLanguage } from '@/shared/config';
import { common, exercises, translator, useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { shuffle } from '@/shared/lib/util';
import { Button } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import { everydayFrenchText } from '../i18n/everydayFrench';
import type { SentenceBuilderQuestion } from '../model/types';
import styles from './EnglishGrammar.module.css';
import ExerciseOutcome, { type NextLessonLink } from './ExerciseOutcome';

type WordTile = {
  id: number;
  text: string;
};

type SentenceBuilderExerciseProps = {
  lessonTitle: string;
  questions: readonly SentenceBuilderQuestion[];
  masteredBanner?: string;
  nextLesson?: NextLessonLink;
  onComplete?: (result: { score: number; total: number }) => void;
  onClose: () => void;
};

const makeTiles = (question: SentenceBuilderQuestion | undefined): WordTile[] => {
  if (!question) {
    return [];
  }

  return shuffle(question.tokens.map((text, index) => ({ id: index, text })));
};

const normalizeSentence = (parts: readonly string[]): string =>
  parts
    .join(' ')
    .replace(/\s+([?.!,])/g, '$1')
    .replace(/’/g, "'")
    .trim()
    .toLowerCase();

const SentenceBuilderExercise: FC<SentenceBuilderExerciseProps> = ({
  lessonTitle,
  questions,
  masteredBanner,
  nextLesson,
  onComplete,
  onClose,
}) => {
  const { t } = useTranslation(everydayFrenchText);
  const commonText = useTranslation(common);
  const exerciseText = useTranslation(exercises);
  const translationLanguage = useTranslationLanguage()('en');

  const instructions = translator(everydayFrenchText, translationLanguage);

  const [deck, setDeck] = useState<SentenceBuilderQuestion[]>(() => shuffle(questions));
  const [index, setIndex] = useState(0);
  const [tiles, setTiles] = useState<WordTile[]>(() => makeTiles(deck[0]));
  const [placedIds, setPlacedIds] = useState<number[]>([]);
  const [verdict, setVerdict] = useState<'ok' | 'bad' | null>(null);
  const [acceptedSentence, setAcceptedSentence] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => () => stopSpeaking(), []);

  const current = deck[index];
  const title = `${t('sentenceTitle')} — ${lessonTitle}`;

  const loadQuestion = (nextIndex: number, list = deck) => {
    stopSpeaking();
    setIndex(nextIndex);
    setTiles(makeTiles(list[nextIndex]));
    setPlacedIds([]);
    setVerdict(null);
    setAcceptedSentence(null);
  };

  const restart = () => {
    const nextDeck = shuffle(questions);
    setDeck(nextDeck);
    setScore(0);
    setFinished(false);
    loadQuestion(0, nextDeck);
  };

  if (finished || !current) {
    return (
      <ExerciseOutcome
        title={title}
        score={score}
        total={deck.length}
        {...(masteredBanner ? { masteredBanner } : {})}
        {...(nextLesson ? { nextLesson } : {})}
        onRestart={restart}
        onClose={onClose}
      />
    );
  }

  const tileById = new Map(tiles.map((tile) => [tile.id, tile.text]));
  const usedIds = new Set(placedIds);
  const allPlaced = placedIds.length === tiles.length;

  const addTile = (tileId: number) => {
    if (verdict !== null || usedIds.has(tileId)) {
      return;
    }

    setPlacedIds((previous) => [...previous, tileId]);
  };

  const removeTile = (position: number) => {
    if (verdict !== null) {
      return;
    }

    setPlacedIds((previous) => previous.filter((_item, currentIndex) => currentIndex !== position));
  };

  const clearPlaced = () => {
    if (verdict !== null) {
      return;
    }

    setPlacedIds([]);
  };

  const check = () => {
    if (!allPlaced || verdict !== null) {
      return;
    }

    const builtWords = placedIds.map((id) => tileById.get(id) ?? '');
    const actual = normalizeSentence(builtWords);
    const matched = [current.sentence, ...(current.acceptedSentences ?? [])].find(
      (sentence) => normalizeSentence([sentence]) === actual
    );
    const isRight = matched !== undefined;
    setAcceptedSentence(matched ?? null);

    setVerdict(isRight ? 'ok' : 'bad');

    if (isRight) {
      setScore((previous) => previous + 1);
    }
  };

  const advance = () => {
    stopSpeaking();

    if (index + 1 >= deck.length) {
      setFinished(true);
      onComplete?.({ score, total: deck.length });

      return;
    }

    loadQuestion(index + 1);
  };

  let zoneClass = styles['builder-zone'] ?? '';

  if (verdict === 'ok') {
    zoneClass = `${zoneClass} ${styles['builder-zone-ok'] ?? ''}`;
  } else if (verdict === 'bad') {
    zoneClass = `${zoneClass} ${styles['builder-zone-bad'] ?? ''}`;
  }

  return (
    <div className="ex">
      <ExerciseHead title={title} onClose={onClose} closeLabel={t('backToTopic')}>
        <span className="progress">
          {t('progress', { current: index + 1, total: deck.length })}
        </span>
      </ExerciseHead>
      <p className="hint" lang={translationLanguage}>
        {instructions.t('sentenceHint')}
      </p>

      <p className={styles['builder-prompt']} lang={translationLanguage}>
        {current.translation[translationLanguage]}
      </p>

      <div className={zoneClass} aria-label={t('sentenceYourOrder')}>
        {placedIds.length === 0 ? (
          <p className={styles['builder-empty']}>{t('sentenceEmpty')}</p>
        ) : (
          placedIds.map((tileId, position) => (
            <Button
              key={`${tileId}-${position}`}
              variant="unstyled"
              className={`${styles['word-tile']} ${styles['word-tile-placed']}`}
              disabled={verdict !== null}
              lang="en"
              onClick={() => removeTile(position)}
            >
              {tileById.get(tileId)}
            </Button>
          ))
        )}
      </div>

      <div className={styles['tile-bank']} aria-label={t('sentenceWordBank')}>
        {tiles.map((tile) => {
          const isUsed = usedIds.has(tile.id);

          return (
            <Button
              key={tile.id}
              variant="unstyled"
              className={`${styles['word-tile']} ${isUsed ? styles['word-tile-used'] : ''}`.trim()}
              disabled={verdict !== null || isUsed}
              lang="en"
              onClick={() => addTile(tile.id)}
            >
              {tile.text}
            </Button>
          );
        })}
      </div>

      {verdict === null ? (
        <div className={styles['builder-actions']}>
          <Button variant="primary" disabled={!allPlaced} onClick={check}>
            {exerciseText.t('checkAnswers')}
          </Button>
          {placedIds.length > 0 && (
            <Button onClick={clearPlaced}>
              <RotateCcw size={15} aria-hidden="true" /> {t('sentenceClear')}
            </Button>
          )}
        </div>
      ) : (
        <div className={`feedback ${verdict}`} role="status">
          <div className={styles['feedback-head']}>
            {verdict === 'ok' ? (
              <>
                <strong>{commonText.t('right')}</strong>
                <span className={styles['feedback-sentence']} lang="en">
                  {acceptedSentence ?? current.sentence}
                </span>
              </>
            ) : (
              <span>
                {commonText.rich(
                  'answerIs',
                  { b: (chunk) => <b lang="en">{chunk}</b> },
                  { answer: current.sentence }
                )}
              </span>
            )}
            <Speak text={acceptedSentence ?? current.sentence} language="en" />
          </div>
          <p className={styles['feedback-note']} lang={translationLanguage}>
            {current.explanation[translationLanguage]}
          </p>
          <Button variant="primary" onClick={advance}>
            {index + 1 < deck.length ? commonText.t('next') : commonText.t('seeScore')}
          </Button>
        </div>
      )}
    </div>
  );
};

export default SentenceBuilderExercise;
