import { type FC, useState } from 'react';

import type { UiLanguage } from '@/shared/i18n';
import { common, useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';

import { dialoguePracticeText } from '../i18n/dialoguePractice';
import { everydayFrenchText } from '../i18n/everydayFrench';
import type { ListeningRound } from '../model/types';
import ListeningRoundView from './ListeningRoundView';

type DialogueListeningExerciseProps = {
  lessonTitle: string;
  rounds: readonly ListeningRound[];
  translationLanguage: UiLanguage;
  language: 'fr' | 'en';
  onClose: () => void;
};

const DialogueListeningExercise: FC<DialogueListeningExerciseProps> = ({
  lessonTitle,
  rounds,
  translationLanguage,
  language,
  onClose,
}) => {
  const { t } = useTranslation(dialoguePracticeText);
  const everydayText = useTranslation(everydayFrenchText);
  const commonText = useTranslation(common);
  const [answers, setAnswers] = useState<(boolean | null)[]>([]);

  const round = rounds[answers.length];
  const scored = answers.filter((answer) => answer !== null);
  const skipped = answers.length - scored.length;

  return (
    <div className="ex">
      <ExerciseHead
        title={`${t('listenTitle')} — ${lessonTitle}`}
        onClose={onClose}
        closeLabel={everydayText.t('backToTopic')}
      >
        {round && (
          <span className="progress">
            {everydayText.t('progress', { current: answers.length + 1, total: rounds.length })}
          </span>
        )}
      </ExerciseHead>
      {round ? (
        <ListeningRoundView
          key={answers.length}
          round={round}
          translationLanguage={translationLanguage}
          language={language}
          last={answers.length + 1 === rounds.length}
          onAdvance={(correct) => setAnswers((previous) => [...previous, correct])}
        />
      ) : (
        <>
          <p className="score" role="status">
            {scored.length
              ? commonText.t('scoreLine', {
                  score: scored.filter(Boolean).length,
                  total: scored.length,
                })
              : t('noScoredAnswers')}
          </p>
          {skipped > 0 && <p>{t('skippedCount', { count: skipped })}</p>}
          <p className="hint">{t('practiceOnly')}</p>
          <div className="row-actions">
            <Button variant="primary" onClick={() => setAnswers([])}>
              {everydayText.t('again')}
            </Button>
            <Button onClick={onClose}>{everydayText.t('backToTopic')}</Button>
          </div>
        </>
      )}
    </div>
  );
};

export default DialogueListeningExercise;
