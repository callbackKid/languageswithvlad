import { type FC, useEffect, useState } from 'react';

import { type Analysis } from '@/entities/lesson';
import { type Language, useTranslationLanguage } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { Button, Segmented } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';
import WaitingFact from '@/shared/ui/WaitingFact';
import { WordsTab } from '@/widgets/word-list';

import { reader } from '../i18n/reader';
import { type ReaderText, type TextStudy } from '../model/types';
import { type Busy } from '../model/useReaderTexts';
import styles from './ReaderStudy.module.css';

type TrueFalseProps = {
  statements: TextStudy['statements'];
  language: Language;
};

const TrueFalse: FC<TrueFalseProps> = ({ statements, language }) => {
  const { t } = useTranslation(reader);
  const translationOf = useTranslationLanguage();
  const [answers, setAnswers] = useState<Record<number, boolean>>({});

  const answered = Object.keys(answers).length;
  const score = statements.filter(
    (statement, index) => answers[index] === statement.correct
  ).length;

  return (
    <>
      <ol className={styles['true-false']}>
        {statements.map((statement, index) => {
          const answer = answers[index];
          const isRight = answer === statement.correct;

          return (
            <li key={statement.text}>
              <p lang={language}>
                {statement.text} <Speak text={statement.text} language={language} />
              </p>
              {answer === undefined ? (
                <Segmented label={t('trueFalseTitle')}>
                  {[true, false].map((choice) => (
                    <Button
                      variant="unstyled"
                      key={String(choice)}
                      onClick={() => setAnswers({ ...answers, [index]: choice })}
                    >
                      {choice ? t('isTrue') : t('isFalse')}
                    </Button>
                  ))}
                </Segmented>
              ) : (
                <p className={'feedback ' + (isRight ? 'ok' : 'bad')} role="status">
                  {isRight ? t('answerRight') : t('answerWrong')}{' '}
                  <b>{statement.correct ? t('isTrue') : t('isFalse')}.</b>{' '}
                  <span data-no-word-actions lang={translationOf(language)}>
                    {statement.why}
                  </span>
                </p>
              )}
            </li>
          );
        })}
      </ol>
      {answered === statements.length && statements.length > 0 && (
        <p className="score">{t('trueFalseScore', { score, total: statements.length })}</p>
      )}
    </>
  );
};

type ReaderStudyProps = {
  current: ReaderText;
  language: Language;
  hasClaude: boolean;
  studying: Busy;
  onStudy: () => void;
};

const ReaderStudy: FC<ReaderStudyProps> = ({ current, language, hasClaude, studying, onStudy }) => {
  const { t } = useTranslation(reader);
  const translationOf = useTranslationLanguage();

  useEffect(() => () => stopSpeaking(), [current.id]);

  const studyAnalysis: Analysis | null = current.study
    ? { language, topic: '', words: current.study.words, pairs: [], verbs: [], local: false }
    : null;

  return (
    <section className={`panel solo ${styles['reader-study']}`}>
      <div className="body">
        <h2 className="sub-h">{t('exercisesTitle')}</h2>
        {studying === 'loading' ? (
          <WaitingFact language={language}>{t('making')}</WaitingFact>
        ) : (
          <>
            {!current.study && <p className="hint">{t('exercisesHint')}</p>}
            <div className="row-actions lead">
              <Button variant={current.study ? undefined : 'primary'} onClick={onStudy}>
                {current.study ? t('makeAgain') : t('makeExercises')}
              </Button>
            </div>
          </>
        )}
        {current.study && studyAnalysis && studying !== 'loading' && (
          <>
            {current.study.words.length > 0 && (
              <>
                <h3 className={styles['reader-heading']}>{t('wordsTitle')}</h3>
                {/* remounted for a new set of words, so its checkboxes start over */}
                <WordsTab
                  key={current.id + current.study.words.length}
                  analysis={studyAnalysis}
                  hasClaude={hasClaude}
                  hidePairs
                />
              </>
            )}
            {current.study.questions.length > 0 && (
              <>
                <h3 className={styles['reader-heading']}>{t('questionsTitle')}</h3>
                <p className="hint">{t('questionsHint')}</p>
                <ol className={styles['reader-questions']}>
                  {current.study.questions.map((item) => (
                    <li key={item.question}>
                      <span lang={language}>{item.question}</span>{' '}
                      <Speak text={item.question} language={language} />
                      {item.ru && (
                        <span
                          className={styles.translation}
                          data-no-word-actions
                          lang={translationOf(language)}
                        >
                          {item.ru}
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </>
            )}
            {current.study.statements.length > 0 && (
              <>
                <h3 className={styles['reader-heading']}>{t('trueFalseTitle')}</h3>
                <TrueFalse
                  key={current.id + current.study.statements[0]?.text}
                  statements={current.study.statements}
                  language={language}
                />
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default ReaderStudy;
