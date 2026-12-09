import type { FC } from 'react';

import { type QuizItem } from '@/entities/lesson';
import { Transcription } from '@/entities/word';
import { type Language, useTranslationLanguage } from '@/shared/config';
import { exercises, learning, useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';

import { type QuizResult } from './QuizFeedback';

type ChoiceQuizItem = Extract<QuizItem, { kind: 'pick-ru' | 'pick-fr' | 'gap' }>;

type QuizChoiceQuestionProps = {
  question: ChoiceQuizItem;
  language: Language;
  rightAnswer: string;
  picked: string | null;
  result: QuizResult | null;
  onPick: (choice: string) => void;
};

const QuizChoiceQuestion: FC<QuizChoiceQuestionProps> = ({
  question,
  language,
  rightAnswer,
  picked,
  result,
  onPick,
}) => {
  const { t: tx } = useTranslation(exercises);
  const names = useTranslation(learning);
  const translationOf = useTranslationLanguage();

  let gapState = '';
  if (result != null) {
    gapState = result === 'ok' ? ' ok' : ' bad';
  }
  let promptLabel: string;
  if (question.kind === 'pick-ru') {
    promptLabel = tx('pickTranslation');
  } else if (question.kind === 'gap') {
    promptLabel = tx('pickForGap');
  } else {
    promptLabel = names.t(`pickWord.${language}`);
  }

  return (
    <>
      {question.kind === 'gap' && (
        <p className="sentence" lang={language}>
          {question.before}{' '}
          <span className={'gap' + gapState}>{result == null ? '\u00a0' : question.answer}</span>{' '}
          {question.after}
        </p>
      )}
      {question.kind === 'pick-ru' && (
        <p className="quiz-word">
          <span lang={language}>{question.word.fr}</span>
          {question.word.tr && <Transcription tr={question.word.tr} />}
          <Speak text={question.word.fr} language={language} />
        </p>
      )}
      {question.kind === 'pick-fr' && (
        <p className="quiz-word ru" lang={translationOf(question.word.language)}>
          {question.word.ru}
        </p>
      )}
      <p className="ru-line">{promptLabel}</p>
      <div className="choices">
        {question.choices.map((choice) => {
          let stateClass = '';
          if (picked != null) {
            if (choice === rightAnswer) {
              stateClass = ' ok';
            } else if (choice === picked) {
              stateClass = ' bad';
            }
          }
          return (
            <Button
              variant="unstyled"
              key={choice}
              className={'choice' + stateClass + (question.kind === 'pick-ru' ? ' ru' : '')}
              lang={question.kind === 'pick-ru' ? translationOf(question.word.language) : language}
              disabled={picked != null}
              onClick={() => onPick(choice)}
            >
              {choice}
            </Button>
          );
        })}
      </div>
    </>
  );
};

export default QuizChoiceQuestion;
