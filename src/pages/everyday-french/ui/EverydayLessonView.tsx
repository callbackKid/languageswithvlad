import { Check, CheckCircle2 } from 'lucide-react';
import { type FC, useState } from 'react';

import { SoundMarkupBar, SoundText, useSoundColours } from '@/features/sound-markup';
import { useTranslationLanguage } from '@/shared/config';
import { translator, useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { Button } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';
import { LessonNotesCard } from '@/widgets/lesson-notes';

import { everydayFrenchText } from '../i18n/everydayFrench';
import {
  MASTERY_EXERCISES,
  hasPassedExercise,
  isLessonMastered,
  passedExerciseCount,
  recordEnglishExerciseResult,
  useEnglishProgress,
} from '../model/english/progress';
import { findEnglishStageLesson, nextEnglishLesson } from '../model/english/stages';
import { practiceRound } from '../model/round';
import type { EverydayLesson, EverydayWord } from '../model/types';
import grammarStyles from './EnglishGrammar.module.css';
import EnglishGrammarSections from './EnglishGrammarSections';
import EverydayExerciseRunner, { type EverydayExerciseMode } from './EverydayExerciseRunner';
import styles from './EverydayFrench.module.css';
import WordCard from './WordCard';

type EverydayLessonViewProps = {
  lesson: EverydayLesson;
};

const EverydayLessonView: FC<EverydayLessonViewProps> = ({ lesson }) => {
  const { t } = useTranslation(everydayFrenchText);
  const translationOf = useTranslationLanguage();
  const progress = useEnglishProgress();

  const language = lesson.language ?? 'fr';
  const isEnglish = language === 'en';

  const showColours = useSoundColours() && language === 'fr';

  const pictures =
    lesson.id !== 'countries' && isEnglish && lesson.words.every((item) => item.picture);
  const translationLanguage = translationOf(language);

  const [exercise, setExercise] = useState<EverydayExerciseMode | null>(null);
  const [matchRound, setMatchRound] = useState(0);
  const [masteredNow, setMasteredNow] = useState(false);
  const [selection, setSelection] = useState(() => practiceRound(lesson.words, language));

  const stageLesson = isEnglish ? findEnglishStageLesson(lesson.id) : undefined;
  const mastered = isEnglish && isLessonMastered(progress, lesson.id);
  const passedCount = isEnglish ? passedExerciseCount(progress, lesson.id) : 0;
  const nextLesson = isEnglish && mastered ? nextEnglishLesson(lesson.id) : undefined;

  const closeExercise = () => {
    stopSpeaking();
    setExercise(null);
    setMasteredNow(false);
  };

  const startMatch = () => {
    setSelection(practiceRound(lesson.words, language));
    setMatchRound((previous) => previous + 1);
    setExercise('match');
  };

  const handleComplete = (mode: EverydayExerciseMode, result: { score: number; total: number }) => {
    if (!isEnglish) {
      return;
    }

    const outcome = recordEnglishExerciseResult(lesson.id, mode, result.score, result.total);

    if (outcome.masteredNow) {
      setMasteredNow(true);
    }
  };

  const masteredBanner = masteredNow
    ? t('lessonMasteredNote', { count: stageLesson?.wordCount ?? lesson.words.length })
    : undefined;

  const matchHint = pictures ? 'pictureHint' : 'matchHint';
  const instructions = translator(everydayFrenchText, translationLanguage);

  const titleId = `${lesson.id}-title`;
  const wordsId = `${lesson.id}-words`;
  const phrasesId = `${lesson.id}-phrases`;
  const dialoguesId = `${lesson.id}-dialogues`;
  const exercisesId = `${lesson.id}-exercises`;

  const exerciseCards: {
    mode: EverydayExerciseMode;
    title: string;
    hint: string;
    onStart: () => void;
  }[] = [
    ...(lesson.choiceExercise && lesson.choiceExercise.length > 0
      ? [
          {
            mode: 'choice' as const,
            title: t('choiceTitle'),
            hint: instructions.t('choiceHint'),
            onStart: () => setExercise('choice'),
          },
        ]
      : []),
    ...(lesson.sentenceExercise && lesson.sentenceExercise.length > 0
      ? [
          {
            mode: 'sentence' as const,
            title: t('sentenceTitle'),
            hint: instructions.t('sentenceHint'),
            onStart: () => setExercise('sentence'),
          },
        ]
      : []),
    ...(lesson.spotFixExercise && lesson.spotFixExercise.length > 0
      ? [
          {
            mode: 'spot-fix' as const,
            title: t('spotFixTitle'),
            hint: instructions.t('spotFixHint'),
            onStart: () => setExercise('spot-fix'),
          },
        ]
      : []),
    {
      mode: 'gaps',
      title: t('gapTitle'),
      hint: instructions.t('gapHint'),
      onStart: () => setExercise('gaps'),
    },
    {
      mode: 'order',
      title: t('orderTitle'),
      hint: instructions.t('orderHint'),
      onStart: () => setExercise('order'),
    },
    {
      mode: 'match',
      title: t(pictures ? 'pictureTitle' : 'matchTitle'),
      hint: instructions.t(matchHint),
      onStart: startMatch,
    },
  ];

  return (
    <div className={styles['lesson-layout']}>
      {exercise !== null ? (
        <div className={styles['lesson-main']}>
          <EverydayExerciseRunner
            mode={exercise}
            lesson={lesson}
            language={language}
            translationLanguage={translationLanguage}
            pictures={pictures}
            matchRound={matchRound}
            selection={selection}
            {...(masteredBanner ? { masteredBanner } : {})}
            {...(nextLesson ? { nextLesson } : {})}
            onRestartMatch={startMatch}
            onComplete={handleComplete}
            onClose={closeExercise}
          />
        </div>
      ) : (
        <article className={styles['lesson-main']} aria-labelledby={titleId}>
          <header className={styles.intro}>
            <p className={styles.eyebrow} lang={language}>
              {lesson.eyebrow}
            </p>
            <h2 id={titleId} lang={language}>
              {lesson.title}
            </h2>
            <p lang={translationLanguage}>{lesson.intro[translationLanguage]}</p>
            {isEnglish && (
              <p
                className={`${grammarStyles['mastery-bar']} ${mastered ? grammarStyles['mastery-done'] : ''}`.trim()}
              >
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>
                  {mastered
                    ? t('lessonMastered')
                    : t('masteryProgress', {
                        done: Math.min(passedCount, MASTERY_EXERCISES),
                        needed: MASTERY_EXERCISES,
                      })}
                </span>
              </p>
            )}
          </header>

          <section aria-labelledby={exercisesId}>
            <h3 id={exercisesId}>{t('exercisesHeading')}</h3>
            <div className={styles['exercise-grid']}>
              {exerciseCards.map((item) => {
                const passed = isEnglish && hasPassedExercise(progress, lesson.id, item.mode);

                return (
                  <Button
                    key={item.mode}
                    variant="unstyled"
                    className={styles['exercise-card']}
                    onClick={item.onStart}
                  >
                    <span className={grammarStyles['exercise-card-head']}>
                      <strong>{item.title}</strong>
                      {passed && (
                        <span className={grammarStyles['passed-badge']}>
                          <Check size={12} aria-hidden="true" /> {t('exercisePassed')}
                        </span>
                      )}
                    </span>
                    <span lang={translationLanguage}>{item.hint}</span>
                  </Button>
                );
              })}
            </div>
          </section>

          {isEnglish && (
            <EnglishGrammarSections
              lessonId={lesson.id}
              {...(lesson.grammarRules ? { grammarRules: lesson.grammarRules } : {})}
              {...(lesson.contrasts ? { contrasts: lesson.contrasts } : {})}
              translationLanguage={translationLanguage}
            />
          )}

          <section aria-labelledby={wordsId}>
            <h3 id={wordsId}>{t('wordsHeading')}</h3>
            {language === 'fr' && <SoundMarkupBar />}
            {lesson.words.some((item) => item.group) ? (
              <div className={styles['word-groups']}>
                {Array.from(
                  lesson.words.reduce((groups, item) => {
                    const name = item.group ?? '';
                    const existing = groups.get(name);

                    if (existing) {
                      existing.push(item);
                    } else {
                      groups.set(name, [item]);
                    }

                    return groups;
                  }, new Map<string, EverydayWord[]>())
                ).map(([groupTitle, items]) => (
                  <div key={groupTitle} className={styles['word-group']}>
                    {groupTitle && <h4 lang={language}>{groupTitle}</h4>}
                    <ul
                      className={`${styles.words} ${pictures ? styles['words-pictured'] : ''}`.trim()}
                    >
                      {items.map((item) => (
                        <WordCard
                          key={item.word}
                          language={language}
                          item={item}
                          translationLanguage={translationLanguage}
                          showColours={showColours}
                        />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <ul className={`${styles.words} ${pictures ? styles['words-pictured'] : ''}`.trim()}>
                {lesson.words.map((item) => (
                  <WordCard
                    key={item.word}
                    language={language}
                    item={item}
                    translationLanguage={translationLanguage}
                    showColours={showColours}
                  />
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby={phrasesId}>
            <h3 id={phrasesId}>{t('phrasesHeading')}</h3>
            <div lang={language} className={styles['phrase-groups']}>
              {lesson.phrases.map(({ title: groupTitle, phrases, swatches }) => (
                <div className={styles['phrase-group']} key={groupTitle}>
                  <h4>{groupTitle}</h4>
                  <ul>
                    {phrases.map((phrase, index) => (
                      <li key={phrase}>
                        <span>
                          {swatches?.[index] && (
                            <img
                              width={16}
                              height={16}
                              className={styles.swatch}
                              src={swatches[index]}
                              alt=""
                            />
                          )}
                          <SoundText text={phrase} enabled={showColours} />
                        </span>
                        <Speak text={phrase} language={language} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby={dialoguesId}>
            <h3 id={dialoguesId} lang={lesson.dialoguesTitle ? language : undefined}>
              {lesson.dialoguesTitle ?? t('dialoguesHeading')}
            </h3>
            <div className={styles.dialogues} lang={language}>
              {lesson.dialogues.map(({ title: dialogueTitle, turns }, index) => (
                <details className={styles.dialogue} key={dialogueTitle} open={index === 0}>
                  <summary>{dialogueTitle}</summary>
                  <dl>
                    {turns.map(({ who, text }, turnIndex) => (
                      <div className={styles.turn} key={`${turnIndex}-${text}`}>
                        <dt>{who}</dt>
                        <dd className={styles['turn-line']}>
                          <span>
                            <SoundText text={text} enabled={showColours} />
                          </span>
                          <Speak text={text} language={language} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </details>
              ))}
            </div>
          </section>
        </article>
      )}
      <div className={styles['notes-aside']}>
        <LessonNotesCard
          key={lesson.id}
          cardId="everyday-notes"
          storageKey={`everyday-notes:${lesson.id}`}
          hint={t('notesHint')}
          placeholder={t('notesPlaceholder')}
          className={styles['notes-card']}
        />
      </div>
    </div>
  );
};

export default EverydayLessonView;
