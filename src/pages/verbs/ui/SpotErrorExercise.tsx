import { type FC, useEffect, useState } from 'react';

import { common, useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { shuffle } from '@/shared/lib/util';
import { Button } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import { verbsText } from '../i18n/verbs';
import { type SpotErrorItem } from '../model/frenchVerbs';

type SpotErrorExerciseProps = {
  verbTitle: string;
  rounds: SpotErrorItem[];
  onClose: () => void;
};

const SpotErrorExercise: FC<SpotErrorExerciseProps> = ({ verbTitle, rounds, onClose }) => {
  const { t, rich } = useTranslation(verbsText);
  const commonText = useTranslation(common);
  const [deck, setDeck] = useState(() => shuffle(rounds));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  useEffect(() => () => stopSpeaking(), []);

  const current = deck[index];

  const again = () => {
    stopSpeaking();
    setDeck(shuffle(rounds));
    setIndex(0);
    setPicked(null);
    setScore(0);
  };

  const head = (
    <ExerciseHead
      title={`${t('spotErrorTitle')} — ${verbTitle}`}
      onClose={onClose}
      closeLabel={t('backToVerb')}
    />
  );

  if (!current) {
    return (
      <div className="ex">
        {head}
        <p className="score">{commonText.t('scoreLine', { score, total: deck.length })}</p>
        <div className="row-actions">
          <Button variant="primary" onClick={again}>
            {t('again')}
          </Button>
          <Button onClick={onClose}>{t('backToVerb')}</Button>
        </div>
      </div>
    );
  }

  const isCorrect = picked === current.wrongIndex;

  return (
    <div className="ex">
      {head}
      <p className="hint">
        {t('progress', { current: index + 1, total: deck.length })} · {t('spotErrorHint')}
      </p>
      <div className="choices">
        {current.items.map((item, itemIndex) => {
          let stateClass = '';

          if (picked !== null) {
            if (itemIndex === current.wrongIndex) {
              stateClass = ' ok';
            } else if (itemIndex === picked) {
              stateClass = ' bad';
            }
          }

          return (
            <Button
              key={item}
              variant="unstyled"
              className={'choice' + stateClass}
              lang="fr"
              disabled={picked !== null}
              onClick={() => {
                setPicked(itemIndex);

                if (itemIndex === current.wrongIndex) {
                  setScore((previous) => previous + 1);
                }
              }}
            >
              {item}
            </Button>
          );
        })}
      </div>
      {picked !== null && (
        <div className={`feedback ${isCorrect ? 'ok' : 'bad'}`} role="status">
          <p>
            {isCorrect && <>{commonText.t('right')} </>}
            {rich(
              'spotErrorCorrection',
              { b: (chunk) => <b lang="fr">{chunk}</b> },
              { correction: current.correction }
            )}{' '}
            <Speak text={current.correction} language="fr" />
          </p>
          <Button
            variant="primary"
            onClick={() => {
              stopSpeaking();
              setIndex((previous) => previous + 1);
              setPicked(null);
            }}
          >
            {index + 1 < deck.length ? commonText.t('next') : commonText.t('seeScore')}
          </Button>
        </div>
      )}
    </div>
  );
};

export default SpotErrorExercise;
