import { Check, CheckCircle2 } from 'lucide-react';
import { type FC, useEffect, useState } from 'react';

import { SoundMarkupBar, SoundText, useSoundColours } from '@/features/sound-markup';
import { useTranslationLanguage } from '@/shared/config';
import { translator, useTranslation } from '@/shared/i18n';
import { stopSpeaking, useVoiceAvailability } from '@/shared/lib/speech';
import { Button } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';

import { phoneticsText } from '../i18n/phonetics';
import {
  MASTERY_EXERCISES,
  hasPassedExercise,
  isLessonMastered,
  passedExerciseCount,
  recordExerciseResult,
  usePhoneticsProgress,
} from '../model/progress';
import { soundRecording, spokenExample } from '../model/pronunciation';
import { findPhoneticsCard, nextPhoneticsCard } from '../model/stages';
import type { PhoneticsLesson } from '../model/types';
import AlphabetGrid from './AlphabetGrid';
import MinimalPairCard from './MinimalPairCard';
import styles from './Phonetics.module.css';
import PhoneticsQuizExercise, { type PhoneticsQuizQuestion } from './PhoneticsQuizExercise';
import PronunciationWord from './PronunciationWord';
import RuleText from './RuleText';

type ExerciseMode = 'listen' | 'odd-one-out' | 'classify';

type PhoneticsDetailProps = {
  lesson: PhoneticsLesson;
};

const PhoneticsDetail: FC<PhoneticsDetailProps> = ({ lesson }) => {
  const { t } = useTranslation(phoneticsText);
  const hasVoice = useVoiceAvailability();
  const language = useTranslationLanguage()('fr');

  const instructions = translator(phoneticsText, language);

  const canHearFrench = hasVoice('fr');

  const showColours = useSoundColours();
  const progress = usePhoneticsProgress();

  const [exercise, setExercise] = useState<ExerciseMode | null>(null);
  const [isNewlyMastered, setNewlyMastered] = useState(false);

  useEffect(() => () => stopSpeaking(), [lesson.slug]);

  const closeExercise = () => {
    stopSpeaking();
    setExercise(null);
    setNewlyMastered(false);
  };

  const card = findPhoneticsCard(lesson.slug);
  const nextCard = nextPhoneticsCard(lesson.slug);
  const mastered = isLessonMastered(progress, lesson.slug);
  const passedCount = passedExerciseCount(progress, lesson.slug);

  const handleComplete = (mode: ExerciseMode, result: { score: number; total: number }) => {
    const outcome = recordExerciseResult(lesson.slug, mode, result.score, result.total);

    if (outcome.masteredNow) {
      setNewlyMastered(true);
    }
  };

  const masteredBanner = isNewlyMastered
    ? t('lessonMasteredNote', { count: card?.wordCount ?? lesson.examples.length })
    : undefined;
  const nextLessonProp =
    mastered && nextCard ? { slug: nextCard.slug, title: nextCard.title } : undefined;

  const isAlphabet = Boolean(lesson.alphabet);
  const listenHint = instructions.t(isAlphabet ? 'listenLetterHint' : 'listenHint');
  const oddTitle = t(isAlphabet ? 'oddLetterTitle' : 'oddOneOutTitle');
  const oddHint = instructions.t(isAlphabet ? 'oddLetterHint' : 'oddOneOutHint');
  const backLabel = t(isAlphabet ? 'backToAlphabet' : 'backToSound');
  const listenLabel = t(isAlphabet ? 'listenLetterButton' : 'listenButton');
  const compareLabel = t(isAlphabet ? 'compareLetters' : 'compareSounds');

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
        hint={listenHint}
        backLabel={backLabel}
        listenLabel={listenLabel}
        {...(masteredBanner ? { masteredBanner } : {})}
        {...(nextLessonProp ? { nextLesson: nextLessonProp } : {})}
        questions={questions}
        onComplete={(result) => handleComplete('listen', result)}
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
        title={`${oddTitle} — ${lesson.title}`}
        hint={oddHint}
        backLabel={backLabel}
        {...(masteredBanner ? { masteredBanner } : {})}
        {...(nextLessonProp ? { nextLesson: nextLessonProp } : {})}
        questions={questions}
        onComplete={(result) => handleComplete('odd-one-out', result)}
        onClose={closeExercise}
      />
    );
  }

  const classifyHint =
    canHearFrench && lesson.classifyHintKey === 'classifySoundHint'
      ? instructions.t('classifyListenHint')
      : instructions.t(lesson.classifyHintKey);

  if (exercise === 'classify') {
    const questions: PhoneticsQuizQuestion[] = lesson.classifyExercise.map((item, position) => ({
      id: `classify-${position}`,
      promptWord: item.highlight,
      options: item.options.map((option) => {
        if (option.kind === 'sound') {
          const recording = soundRecording(option.label);

          return {
            label: option.label,
            isFrench: true,
            ...(recording ? { audio: recording.audio } : {}),
            ...(recording?.revealWord ? { revealWord: recording.revealWord } : {}),
          };
        }

        return { label: t(option.key), isFrench: false };
      }),
      answerIndex: item.answerIndex,
      explanation: item.explanation,
      speakAfter: item.word,
    }));

    return (
      <PhoneticsQuizExercise
        title={`${t('classifyTitle')} — ${lesson.title}`}
        hint={classifyHint}
        backLabel={backLabel}
        {...(masteredBanner ? { masteredBanner } : {})}
        {...(nextLessonProp ? { nextLesson: nextLessonProp } : {})}
        questions={questions}
        onComplete={(result) => handleComplete('classify', result)}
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

      {lesson.alphabet && (
        <AlphabetGrid
          letters={lesson.alphabet}
          {...(lesson.alphabetAudio ? { fullAudio: lesson.alphabetAudio } : {})}
        />
      )}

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

      {lesson.examples.length > 0 && (
        <section aria-labelledby="phonetics-examples">
          <h3 id="phonetics-examples">{t('examplesHeading')}</h3>
          <SoundMarkupBar />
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
      )}

      <section aria-labelledby="phonetics-pairs">
        <h3 id="phonetics-pairs">{t('minimalPairsHeading')}</h3>
        <ul className={styles.pairs}>
          {lesson.minimalPairs.map((pair) => (
            <MinimalPairCard
              key={`${pair.first.word}-${pair.second.word}`}
              pair={pair}
              showColours={showColours}
              compareLabel={compareLabel}
            />
          ))}
        </ul>
      </section>

      <section aria-labelledby="phonetics-sentences">
        <h3 id="phonetics-sentences">{t('sentencesHeading')}</h3>
        <ul className={styles.sentences}>
          {lesson.sentences.map((sentence) => (
            <li key={sentence} className={styles['sentence-row']}>
              <span lang="fr">
                <SoundText text={sentence} enabled={showColours} />
              </span>
              <Speak text={sentence} language="fr" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="phonetics-exercises">
        <h3 id="phonetics-exercises">
          {t(isAlphabet ? 'alphabetExercisesHeading' : 'exercisesHeading')}
        </h3>
        <p
          className={`${styles['mastery-note']}${mastered ? ` ${styles['mastery-note-done']}` : ''}`}
        >
          {mastered ? (
            <>
              <CheckCircle2 size={15} aria-hidden="true" /> {t('lessonMastered')}
            </>
          ) : (
            t('masteryProgress', { done: passedCount, needed: MASTERY_EXERCISES })
          )}
        </p>
        <div className={styles['exercise-grid']}>
          {canHearFrench && (
            <Button
              variant="unstyled"
              className={styles['exercise-card']}
              onClick={() => setExercise('listen')}
            >
              <div className={styles['exercise-card-head']}>
                <strong>{t('listenTitle')}</strong>
                {hasPassedExercise(progress, lesson.slug, 'listen') && (
                  <span className={styles['exercise-passed']}>
                    <Check size={12} aria-hidden="true" /> {t('exercisePassed')}
                  </span>
                )}
              </div>
              <span lang={language}>{listenHint}</span>
            </Button>
          )}
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('odd-one-out')}
          >
            <div className={styles['exercise-card-head']}>
              <strong>{oddTitle}</strong>
              {hasPassedExercise(progress, lesson.slug, 'odd-one-out') && (
                <span className={styles['exercise-passed']}>
                  <Check size={12} aria-hidden="true" /> {t('exercisePassed')}
                </span>
              )}
            </div>
            <span lang={language}>{oddHint}</span>
          </Button>
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('classify')}
          >
            <div className={styles['exercise-card-head']}>
              <strong>{t('classifyTitle')}</strong>
              {hasPassedExercise(progress, lesson.slug, 'classify') && (
                <span className={styles['exercise-passed']}>
                  <Check size={12} aria-hidden="true" /> {t('exercisePassed')}
                </span>
              )}
            </div>
            <span lang={language}>{classifyHint}</span>
          </Button>
        </div>
      </section>
    </article>
  );
};

export default PhoneticsDetail;
