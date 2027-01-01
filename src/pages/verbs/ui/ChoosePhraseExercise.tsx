import { type FC, useEffect, useState } from 'react';

import { common, useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { shuffle } from '@/shared/lib/util';
import { Button } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import { verbsText } from '../i18n/verbs';
import { type ChoosePhraseItem } from '../model/frenchVerbs';

type ChoosePhraseExerciseProps = {
  verbTitle: string;
  items: ChoosePhraseItem[];
  onClose: () => void;
};

const ChoosePhraseExercise: FC<ChoosePhraseExerciseProps> = ({ verbTitle, items, onClose }) => {
  const { t } = useTranslation(verbsText);
  const commonText = useTranslation(common);
  const [deck, setDeck] = useState(() => shuffle(items));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  useEffect(() => () => stopSpeaking(), []);

  const current = deck[index];

  const again = () => {
    stopSpeaking();
    setDeck(shuffle(items));
    setIndex(0);
    setPicked(null);
    setScore(0);
  };

  const head = (
    <ExerciseHead
      title={`${t('chooseTitle')} — ${verbTitle}`}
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

  const isCorrect = picked === current.answer;
  const fullSentence = `${current.before}${current.answer}${current.after}`;

  let gapClass = 'gap';

  if (picked !== null) {
    gapClass = isCorrect ? 'gap ok' : 'gap bad';
  }

  return (
    <div className="ex">
      {head}
      <p className="hint">
        {t('progress', { current: index + 1, total: deck.length })} · {t('chooseHint')}
      </p>
      <p className="sentence" lang="fr">
        {current.before}
        <span className={gapClass}>{picked ?? '\u00a0'}</span>
        {current.after}
        {picked !== null && (
          <>
            {' '}
            <Speak text={fullSentence} language="fr" />
          </>
        )}
      </p>
      <div className="choices">
        {current.options.map((option) => {
          let stateClass = '';

          if (picked !== null) {
            if (option === current.answer) {
              stateClass = ' ok';
            } else if (option === picked) {
              stateClass = ' bad';
            }
          }

          return (
            <Button
              key={option}
              variant="unstyled"
              className={'choice' + stateClass}
              lang="fr"
              disabled={picked !== null}
              onClick={() => {
                setPicked(option);

                if (option === current.answer) {
                  setScore((previous) => previous + 1);
                }
              }}
            >
              {option}
            </Button>
          );
        })}
      </div>
      {picked !== null && (
        <div className={`feedback ${isCorrect ? 'ok' : 'bad'}`} role="status">
          <p>
            {isCorrect
              ? commonText.t('right')
              : commonText.rich(
                  'answerIs',
                  { b: (chunk) => <b lang="fr">{chunk}</b> },
                  { answer: current.answer }
                )}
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

export default ChoosePhraseExercise;
