import { type FC, type RefObject } from 'react';

import { type QuizItem } from '@/entities/lesson';
import { Transcription } from '@/entities/word';
import { type Language, useTranslationLanguage } from '@/shared/config';
import { common, useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';

export type QuizResult = 'ok' | 'bad' | 'accent' | 'article';

type QuizFeedbackProps = {
  question: QuizItem;
  result: QuizResult;
  answer: string;
  language: Language;
  hasMore: boolean;
  nextButtonRef: RefObject<HTMLButtonElement | null>;
  onNext: () => void;
};

const QuizFeedback: FC<QuizFeedbackProps> = ({
  question,
  result,
  answer,
  language,
  hasMore,
  nextButtonRef,
  onNext,
}) => {
  const { t, rich } = useTranslation(common);
  const translationOf = useTranslationLanguage();

  const listen = question.kind !== 'pick-ru' && (
    <>
      {' '}
      <Speak text={answer} language={language} />
    </>
  );

  return (
    <>
      {result === 'ok' && (
        <p className="feedback ok">
          {t('right')}
          {question.kind === 'listen' && (
            <>
              {' '}
              <b lang={language}>{answer}</b>
            </>
          )}
          {listen}
        </p>
      )}
      {result === 'accent' && (
        <p className="feedback warn">
          {rich('almostAccents', { b: (chunk) => <b lang={language}>{chunk}</b> }, { answer })}
          {listen}
        </p>
      )}
      {result === 'article' && (
        <p className="feedback warn">
          {rich('almostArticle', { b: (chunk) => <b lang={language}>{chunk}</b> }, { answer })}
          {listen}
        </p>
      )}
      {result === 'bad' && (
        <p className="feedback bad">
          {rich(
            'answerIs',
            {
              b: (chunk) => (
                <b
                  lang={
                    question.kind === 'pick-ru' ? translationOf(question.word.language) : language
                  }
                >
                  {chunk}
                </b>
              ),
            },
            { answer }
          )}
          {/* A gap answer is an inflected form, so the base word's transcription would not match it. */}
          {question.kind !== 'form' &&
            question.kind !== 'pick-ru' &&
            question.kind !== 'gap' &&
            question.word.tr && (
              <>
                {' '}
                <Transcription tr={question.word.tr} />
              </>
            )}
          {listen}
        </p>
      )}
      {(question.kind === 'listen' || question.kind === 'define' || question.kind === 'gap') && (
        <p className="ru-line" lang={translationOf(question.word.language)}>
          {question.kind === 'gap' ? question.ru : question.word.ru}
        </p>
      )}
      <div className="row-actions">
        <Button ref={nextButtonRef} variant="primary" onClick={onNext}>
          {hasMore ? t('next') : t('seeScore')}
        </Button>
      </div>
    </>
  );
};

export default QuizFeedback;
