import { type FC, Fragment, useState } from 'react';

import { useTranslationLanguage } from '@/shared/config';
import { translator, useTranslation } from '@/shared/i18n';
import { speak, stopSpeaking, useVoiceAvailability } from '@/shared/lib/speech';
import { loadChecked, save } from '@/shared/lib/storage';
import { Button, Checkbox } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';

import { phoneticsText } from '../i18n/phonetics';
import { spokenExample } from '../model/pronunciation';
import type { MinimalPair, PhoneticsLesson } from '../model/types';
import styles from './Phonetics.module.css';
import PhoneticsQuizExercise, { type PhoneticsQuizQuestion } from './PhoneticsQuizExercise';
import PronunciationWord from './PronunciationWord';
import RuleText from './RuleText';

type ExerciseMode = 'listen' | 'odd-one-out' | 'classify';

const SOUND_COLOURS_KEY = 'phonetics-sound-colours';

const readSoundColours = () =>
  loadChecked(SOUND_COLOURS_KEY, (value) => (typeof value === 'boolean' ? value : null)) ?? false;

const PairCard: FC<{ pair: MinimalPair; showColours: boolean }> = ({ pair, showColours }) => {
  const { t } = useTranslation(phoneticsText);
  const hasVoice = useVoiceAvailability();

  const comparison = pair.comparison ?? `${pair.first.word}. ${pair.second.word}.`;

  return (
    <li className={styles['pair-card']}>
      {[pair.first, pair.second].map((item, index) => (
        <Fragment key={item.word}>
          {index === 1 && (
            <span className={styles['pair-vs']} aria-hidden="true">
              ≠
            </span>
          )}
          <div className={styles['pair-side']}>
            <PronunciationWord word={item.word} ipa={item.ipa} showColours={showColours} />
            <Speak text={spokenExample(item.word)} language="fr" />
          </div>
        </Fragment>
      ))}
      {hasVoice('fr') && (
        <div className={styles.compare}>
          <Button onClick={() => speak(comparison, 'fr', 'normal')}>{t('compareSounds')}</Button>
          <Button onClick={() => speak(comparison, 'fr', 'slow')}>{t('slowReplay')}</Button>
        </div>
      )}
    </li>
  );
};

type PhoneticsDetailProps = {
  lesson: PhoneticsLesson;
};

const PhoneticsDetail: FC<PhoneticsDetailProps> = ({ lesson }) => {
  const { t } = useTranslation(phoneticsText);
  const hasVoice = useVoiceAvailability();
  const language = useTranslationLanguage()('fr');

  const instructions = translator(phoneticsText, language);

  const canHearFrench = hasVoice('fr');

  const [showColours, setShowColours] = useState(readSoundColours);
  const [exercise, setExercise] = useState<ExerciseMode | null>(null);

  const changeColours = (enabled: boolean) => {
    setShowColours(enabled);
    save(SOUND_COLOURS_KEY, enabled);
  };

  const closeExercise = () => {
    stopSpeaking();
    setExercise(null);
  };

  if (exercise === 'listen') {
    const questions: PhoneticsQuizQuestion[] = lesson.listenExercise.map((item, position) => ({
      id: `listen-${position}`,
      audioWord: item.audioWord,
      options: item.options.map((label) => ({ label, isFrench: true })),
      answerIndex: item.answerIndex,
      explanation: item.explanation,
      speakAfter: item.audioWord,
    }));

    return (
      <PhoneticsQuizExercise
        title={`${t('listenTitle')} — ${lesson.title}`}
        hint={instructions.t('listenHint')}
        questions={questions}
        onClose={closeExercise}
      />
    );
  }

  if (exercise === 'odd-one-out') {
    const questions: PhoneticsQuizQuestion[] = lesson.oddOneOutExercise.map((item, position) => ({
      id: `odd-${position}`,
      options: item.options.map((label) => ({ label, isFrench: true })),
      answerIndex: item.answerIndex,
      explanation: item.explanation,
      speakAfter: item.options[item.answerIndex],
    }));

    return (
      <PhoneticsQuizExercise
        title={`${t('oddOneOutTitle')} — ${lesson.title}`}
        hint={instructions.t('oddOneOutHint')}
        questions={questions}
        onClose={closeExercise}
      />
    );
  }

  if (exercise === 'classify') {
    const questions: PhoneticsQuizQuestion[] = lesson.classifyExercise.map((item, position) => ({
      id: `classify-${position}`,
      promptWord: item.highlight,
      options: item.options.map((option) =>
        option.kind === 'sound'
          ? { label: option.label, isFrench: true }
          : { label: t(option.key), isFrench: false }
      ),
      answerIndex: item.answerIndex,
      explanation: item.explanation,
      speakAfter: item.word,
    }));

    return (
      <PhoneticsQuizExercise
        title={`${t('classifyTitle')} — ${lesson.title}`}
        hint={instructions.t(lesson.classifyHintKey)}
        questions={questions}
        onClose={closeExercise}
      />
    );
  }

  return (
    <article aria-labelledby="phonetics-lesson-title">
      <header className={styles.intro} lang="fr">
        <p className={styles.eyebrow}>{lesson.eyebrow}</p>
        <div className={styles['intro-title']}>
          <h2 id="phonetics-lesson-title">{lesson.title}</h2>
          <Speak text={spokenExample(lesson.modelWord)} language="fr" />
        </div>
        <p>
          <RuleText rule={lesson.summary} language={language} />
        </p>
      </header>

      <section aria-labelledby="phonetics-rules">
        <h3 id="phonetics-rules">{t('spellingsHeading')}</h3>
        <div className={styles.box}>
          <div className={styles.spellings} lang="fr">
            {lesson.spellings.map((spelling) => (
              <span key={spelling} className={styles['spelling-chip']}>
                {spelling}
              </span>
            ))}
          </div>
          <ul className={styles.rules}>
            {lesson.rules.map((rule) => (
              <li key={rule.fr}>
                <RuleText rule={rule} language={language} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="phonetics-examples">
        <h3 id="phonetics-examples">{t('examplesHeading')}</h3>
        <div className={styles['colour-guide']}>
          <Checkbox checked={showColours} onChange={changeColours}>
            {t('soundColours')}
          </Checkbox>
          {showColours && <p lang={language}>{instructions.t('soundColoursHint')}</p>}
        </div>
        <ul className={styles.examples}>
          {lesson.examples.map((example) => (
            <li key={example.word} className={styles['example-card']}>
              <PronunciationWord
                word={example.word}
                ipa={example.ipa}
                highlight={example.highlight}
                showColours={showColours}
              />
              <Speak text={spokenExample(example.word)} language="fr" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="phonetics-pairs">
        <h3 id="phonetics-pairs">{t('minimalPairsHeading')}</h3>
        <ul className={styles.pairs}>
          {lesson.minimalPairs.map((pair) => (
            <PairCard
              key={`${pair.first.word}-${pair.second.word}`}
              pair={pair}
              showColours={showColours}
            />
          ))}
        </ul>
      </section>

      <section aria-labelledby="phonetics-sentences">
        <h3 id="phonetics-sentences">{t('sentencesHeading')}</h3>
        <ul className={styles.sentences}>
          {lesson.sentences.map((sentence) => (
            <li key={sentence} className={styles['sentence-row']}>
              <span lang="fr">{sentence}</span>
              <Speak text={sentence} language="fr" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="phonetics-exercises">
        <h3 id="phonetics-exercises">{t('exercisesHeading')}</h3>
        <div className={styles['exercise-grid']}>
          {canHearFrench && (
            <Button
              variant="unstyled"
              className={styles['exercise-card']}
              onClick={() => setExercise('listen')}
            >
              <strong>{t('listenTitle')}</strong>
              <span lang={language}>{instructions.t('listenHint')}</span>
            </Button>
          )}
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('odd-one-out')}
          >
            <strong>{t('oddOneOutTitle')}</strong>
            <span lang={language}>{instructions.t('oddOneOutHint')}</span>
          </Button>
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('classify')}
          >
            <strong>{t('classifyTitle')}</strong>
            <span lang={language}>{instructions.t(lesson.classifyHintKey)}</span>
          </Button>
        </div>
      </section>
    </article>
  );
};

export default PhoneticsDetail;
