import { type FC, useEffect, useRef, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { speak } from '@/shared/lib/speech';
import { shuffle } from '@/shared/lib/util';
import { Button } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';

import { verbsText } from '../i18n/verbs';
import { type MatchPair } from '../model/frenchVerbs';
import styles from './Verbs.module.css';

type MatchFormsExerciseProps = {
  verbTitle: string;
  pairs: MatchPair[];
  onClose: () => void;
};

const WRONG_FLASH_MS = 450;

const MatchFormsExercise: FC<MatchFormsExerciseProps> = ({ verbTitle, pairs, onClose }) => {
  const { t } = useTranslation(verbsText);
  const [rightOrder, setRightOrder] = useState<number[]>(() =>
    shuffle(pairs.map((_pair, index) => index))
  );
  const [pickedLeft, setPickedLeft] = useState<number | null>(null);
  const [pickedRight, setPickedRight] = useState<number | null>(null);
  const [matchedLeft, setMatchedLeft] = useState<number[]>([]);
  const [matchedRight, setMatchedRight] = useState<number[]>([]);
  const [wrongPair, setWrongPair] = useState<{ left: number; right: number } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const flashTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(flashTimer.current), []);

  const reset = () => {
    window.clearTimeout(flashTimer.current);
    setRightOrder(shuffle(pairs.map((_pair, index) => index)));
    setPickedLeft(null);
    setPickedRight(null);
    setMatchedLeft([]);
    setMatchedRight([]);
    setWrongPair(null);
    setMistakes(0);
  };

  const evaluate = (leftIndex: number, rightIndex: number) => {
    const leftPair = pairs[leftIndex];
    const rightPair = pairs[rightIndex];

    if (!leftPair || !rightPair) {
      return;
    }

    // Accept identical forms shared by two pronouns (e.g. je fais / tu fais).
    if (leftPair.form === rightPair.form) {
      setMatchedLeft((previous) => [...previous, leftIndex]);
      setMatchedRight((previous) => [...previous, rightIndex]);
      setPickedLeft(null);
      setPickedRight(null);
      setWrongPair(null);
      speak(`${leftPair.pronoun} ${rightPair.form}`, 'fr');

      return;
    }

    setMistakes((previous) => previous + 1);
    setWrongPair({ left: leftIndex, right: rightIndex });
    setPickedLeft(null);
    setPickedRight(null);
    window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setWrongPair(null), WRONG_FLASH_MS);
  };

  const pickLeft = (index: number) => {
    if (matchedLeft.includes(index)) {
      return;
    }

    if (pickedRight !== null) {
      evaluate(index, pickedRight);
    } else {
      setPickedLeft(pickedLeft === index ? null : index);
    }
  };

  const pickRight = (index: number) => {
    if (matchedRight.includes(index)) {
      return;
    }

    if (pickedLeft !== null) {
      evaluate(pickedLeft, index);
    } else {
      setPickedRight(pickedRight === index ? null : index);
    }
  };

  const done = matchedLeft.length === pairs.length;

  return (
    <div className="ex">
      <ExerciseHead
        title={`${t('matchTitle')} — ${verbTitle}`}
        onClose={onClose}
        closeLabel={t('backToVerb')}
      />
      <p className="hint">{t('matchHint')}</p>
      <div className={styles['match-grid']}>
        <div className={styles['match-col']}>
          {pairs.map((pair, index) => {
            const isMatched = matchedLeft.includes(index);
            const isPicked = pickedLeft === index;
            const isWrong = wrongPair?.left === index;
            const classes = [
              styles['match-tile'],
              isMatched ? styles['match-ok'] : '',
              isPicked ? styles['match-picked'] : '',
              isWrong ? styles['match-bad'] : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <Button
                key={pair.pronoun}
                variant="unstyled"
                className={classes}
                lang="fr"
                disabled={isMatched}
                aria-pressed={isPicked}
                onClick={() => pickLeft(index)}
              >
                {pair.pronoun}
              </Button>
            );
          })}
        </div>
        <div className={styles['match-col']}>
          {rightOrder.map((pairIndex) => {
            const pair = pairs[pairIndex];

            if (!pair) {
              return null;
            }

            const isMatched = matchedRight.includes(pairIndex);
            const isPicked = pickedRight === pairIndex;
            const isWrong = wrongPair?.right === pairIndex;
            const classes = [
              styles['match-tile'],
              isMatched ? styles['match-ok'] : '',
              isPicked ? styles['match-picked'] : '',
              isWrong ? styles['match-bad'] : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <Button
                key={pairIndex}
                variant="unstyled"
                className={classes}
                lang="fr"
                disabled={isMatched}
                aria-pressed={isPicked}
                onClick={() => pickRight(pairIndex)}
              >
                {pair.form}
              </Button>
            );
          })}
        </div>
      </div>
      {done && (
        <div className="feedback ok" role="status">
          <p>{mistakes === 0 ? t('matchDonePerfect') : t('matchDone', { count: mistakes })}</p>
          <Button variant="primary" onClick={reset}>
            {t('again')}
          </Button>
        </div>
      )}
    </div>
  );
};

export default MatchFormsExercise;
