import { type FC, useState, useTransition } from 'react';

import { type Lesson } from '@/entities/lesson';
import { type Word } from '@/entities/word';
import { api, ApiError } from '@/shared/api';
import { type Language, type Level, LEVELS, asUiLanguage, getSettings } from '@/shared/config';
import {
  type UiLanguage,
  UI_LANGUAGES,
  common,
  homework as homeworkText,
  translator,
  useTranslation,
} from '@/shared/i18n';
import { load, save } from '@/shared/lib/storage';
import { useCopyFeedback } from '@/shared/lib/useCopyFeedback';
import { isOneOf } from '@/shared/lib/util';
import { Button, FormField, Select, Textarea } from '@/shared/ui/controls';
import WaitingFact from '@/shared/ui/WaitingFact';

import {
  MAX_TRANSLATE_SENTENCES,
  MIN_TRANSLATE_SENTENCES,
  homeworkBlock,
  homeworkLabel,
} from '../model/makeHomework';
import styles from './MakeHomework.module.css';

type Step = 'idle' | 'review';

const DEFAULT_TRANSLATE_SENTENCES = 4;
// The language of the sentences to translate the teacher chose last, kept on this device.
const TRANSLATE_TO_KEY = 'homework:translate-to';

const savedTranslateTo = (): UiLanguage => {
  return asUiLanguage(load(TRANSLATE_TO_KEY)) ?? getSettings().translateTo;
};

const SENTENCE_COUNTS = Array.from(
  { length: MAX_TRANSLATE_SENTENCES - MIN_TRANSLATE_SENTENCES + 1 },
  (_empty, position) => MIN_TRANSLATE_SENTENCES + position
);

type MakeHomeworkProps = {
  lesson: Lesson;
  words: Word[];
  language: Language;
  hasClaude: boolean;
};

/** "Make homework with Claude": a Devoirs: block from the lesson's words and grammar, key words
    first, checked, edited and copied by the teacher. */
const MakeHomework: FC<MakeHomeworkProps> = ({ lesson, words, language, hasClaude }) => {
  const { t } = useTranslation(homeworkText);
  const commonText = useTranslation(common);
  const { isCopied, copy } = useCopyFeedback();
  const [step, setStep] = useState<Step>('idle');
  const [isMaking, startMaking] = useTransition();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [sentences, setSentences] = useState(DEFAULT_TRANSLATE_SENTENCES);
  // the teacher's own level for this language to start with; the student's may differ
  const [level, setLevel] = useState<Level>(() => getSettings().levels[language]);
  const [translateTo, setTranslateTo] = useState<UiLanguage>(savedTranslateTo);

  const make = () => {
    setError('');
    startMaking(async () => {
      try {
        const raw = await api.makeHomework({
          body: lesson.body,
          keyWords: words.filter((word) => word.key).map((word) => word.fr),
          level,
          sentences,
          translateTo,
        });
        setText(homeworkBlock({ raw, lessonNumber: lesson.n, words, gaps: hasClaude }));
        setStep('review');
      } catch (failure) {
        // read at the moment of failure, so a new interface language is used
        setError(
          failure instanceof ApiError ? failure.message : translator(homeworkText).t('makeFailed')
        );
      }
    });
  };

  return (
    <section className={styles['make-homework']}>
      <h2>{t('makeTitle')}</h2>
      <p className="hint">{t('makeHint', { label: homeworkLabel(language) })}</p>
      {!isMaking && (
        <div className={styles['make-homework-options']}>
          <FormField label={t('makeSentences')}>
            <Select
              value={sentences}
              onChange={(event) => setSentences(Number(event.target.value))}
            >
              {SENTENCE_COUNTS.map((count) => (
                <option key={count} value={count}>
                  {count}
                </option>
              ))}
            </Select>
          </FormField>
          <FormField label={t('makeLevel')}>
            <Select
              value={level}
              onChange={(event) => {
                const selected = event.target.value;

                if (isOneOf(LEVELS, selected)) {
                  setLevel(selected);
                }
              }}
            >
              {LEVELS.map((choice) => (
                <option key={choice} value={choice}>
                  {choice}
                </option>
              ))}
            </Select>
          </FormField>
          <FormField label={t('makeTranslateTo')}>
            <Select
              value={translateTo}
              onChange={(event) => {
                const chosen = UI_LANGUAGES.find((option) => option.id === event.target.value);

                if (!chosen) {
                  return;
                }

                setTranslateTo(chosen.id);
                save(TRANSLATE_TO_KEY, chosen.id);
              }}
            >
              {UI_LANGUAGES.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.flag} {option.name}
                </option>
              ))}
            </Select>
          </FormField>
        </div>
      )}
      {!isMaking && step === 'idle' && (
        <div className="row-actions">
          <Button onClick={make}>{t('makeButton')}</Button>
        </div>
      )}
      {isMaking && <WaitingFact language={language}>{t('making')}</WaitingFact>}
      {!isMaking && step === 'review' && (
        <>
          <Textarea
            className={`notes ${styles['homework-text']}`}
            lang={language}
            value={text}
            aria-label={t('homeworkLabel')}
            onChange={(event) => setText(event.target.value)}
          />
          <div className="row-actions">
            <Button variant="primary" disabled={!text.trim()} onClick={() => void copy(text)}>
              {commonText.t(isCopied ? 'copied' : 'copy')}
            </Button>
            <Button onClick={make}>{t('makeAgain')}</Button>
            <Button variant="ghost" onClick={() => setStep('idle')}>
              {commonText.t('close')}
            </Button>
          </div>
        </>
      )}
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
};

export default MakeHomework;
