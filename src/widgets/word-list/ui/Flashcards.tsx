import { type FC, useCallback, useEffect, useState } from 'react';

import { type Word, recordWord, Transcription } from '@/entities/word';
import { useTranslationLanguage } from '@/shared/config';
import { common, exercises, useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { shuffle } from '@/shared/lib/util';
import { Button, Segmented } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import styles from './Flashcards.module.css';

type FlashcardsProps = {
  words: Word[];
  onClose: () => void;
  onRestart: () => void;
};

const Flashcards: FC<FlashcardsProps> = ({ words, onClose, onRestart }) => {
  const { t } = useTranslation(exercises);
  const commonText = useTranslation(common);
  const [deck, setDeck] = useState(() => shuffle(words));
  const translationOf = useTranslationLanguage();
  const [done, setDone] = useState(0);
  const [flipped, setFlipped] = useState(false);
  // "fr" direction means from the language being learned into the translation language
  const [direction, setDirection] = useState<'fr' | 'ru'>('fr');

  const currentCard = deck[0];
  const cardLanguage = currentCard?.language ?? words[0]?.language ?? 'fr';
  const cardTranslation = translationOf(cardLanguage);
  const code = cardLanguage.toUpperCase();
  const translationCode = cardTranslation.toUpperCase();

  useEffect(() => () => stopSpeaking(), []);

  const know = useCallback(() => {
    stopSpeaking();

    if (currentCard) {
      recordWord(currentCard, true);
    }

    setDeck((previous) => previous.slice(1));
    setDone((previous) => previous + 1);
    setFlipped(false);
  }, [currentCard]);
  const again = useCallback(() => {
    stopSpeaking();

    if (currentCard) {
      recordWord(currentCard, false);
    }

    setDeck((previous) => {
      const [first, ...others] = previous;

      return first ? [...others, first] : previous;
    });
    setFlipped(false);
  }, [currentCard]);

  useEffect(() => {
    if (!deck.length) {
      return;
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (event.target instanceof HTMLElement) {
        if (event.target.closest('input, textarea, select')) {
          return;
        }

        if (event.key === ' ' && event.target.closest('button, a')) {
          return;
        }
      }

      if (event.key === ' ') {
        event.preventDefault();
        setFlipped((previous) => !previous);
      } else if (event.key === 'ArrowRight') {
        know();
      } else if (event.key === 'ArrowLeft') {
        again();
      }
    };

    window.addEventListener('keydown', onKey);

    return () => window.removeEventListener('keydown', onKey);
  }, [deck.length, know, again]);

  const directionToggle = (
    <Segmented label={t('direction')}>
      <Button
        variant="unstyled"
        aria-pressed={direction === 'fr'}
        onClick={() => {
          stopSpeaking();
          setDirection('fr');
          setFlipped(false);
        }}
      >
        {code} → {translationCode}
      </Button>
      <Button
        variant="unstyled"
        aria-pressed={direction === 'ru'}
        onClick={() => {
          stopSpeaking();
          setDirection('ru');
          setFlipped(false);
        }}
      >
        {translationCode} → {code}
      </Button>
    </Segmented>
  );

  const card = deck[0];

  if (!card) {
    return (
      <div className="ex">
        <ExerciseHead title={t('flashcards')} onClose={onClose}>
          {directionToggle}
        </ExerciseHead>
        <p className="score">{t('cardsDone', { count: words.length })}</p>
        <div className="row-actions">
          <Button variant="primary" onClick={onRestart}>
            {t('startOver')}
          </Button>
        </div>
      </div>
    );
  }

  const [front, back] = direction === 'fr' ? [card.fr, card.ru] : [card.ru, card.fr];

  return (
    <div className="ex">
      <ExerciseHead title={t('flashcards')} onClose={onClose}>
        <span className="progress">{t('known', { done, total: words.length })}</span>
        {directionToggle}
      </ExerciseHead>
      <Button
        variant="unstyled"
        className={styles.card}
        onClick={() => setFlipped((previous) => !previous)}
      >
        <span className={styles.face} lang={direction === 'fr' ? cardLanguage : cardTranslation}>
          {front}
        </span>
        {direction === 'fr' && card.tr && <Transcription tr={card.tr} />}
        {flipped ? (
          <span className={styles.back} lang={direction === 'fr' ? cardTranslation : cardLanguage}>
            {back}
            {direction === 'ru' && card.tr && (
              <>
                {' '}
                <Transcription tr={card.tr} />
              </>
            )}
          </span>
        ) : (
          <span className={styles.sub}>{t('tapToSee')}</span>
        )}
      </Button>
      <div className={styles['card-actions']}>
        {direction === 'ru' && !flipped ? (
          <Speak text={card.fr} language={cardLanguage} label={commonText.t('listen')} />
        ) : (
          <Speak text={card.fr} language={cardLanguage} />
        )}
        <Button className="big" onClick={again}>
          {t('again')}
        </Button>
        <Button variant="primary" className="big" onClick={know}>
          {t('iKnowIt')}
        </Button>
      </div>
      <p className="kbd">{t('keys')}</p>
    </div>
  );
};

export default Flashcards;
