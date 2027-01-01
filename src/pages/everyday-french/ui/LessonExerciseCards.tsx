import { Check } from 'lucide-react';
import type { FC } from 'react';

import { type UiLanguage, translator, useTranslation } from '@/shared/i18n';
import { useVoiceAvailability } from '@/shared/lib/speech';
import { Button } from '@/shared/ui/controls';

import { dialoguePracticeText } from '../i18n/dialoguePractice';
import { everydayFrenchText } from '../i18n/everydayFrench';
import { type EnglishProgress, hasPassedExercise } from '../model/english/progress';
import type { EverydayLesson } from '../model/types';
import grammarStyles from './EnglishGrammar.module.css';
import type { EverydayExerciseMode } from './EverydayExerciseRunner';
import styles from './EverydayFrench.module.css';

type LessonExerciseCardsProps = {
  lesson: EverydayLesson;
  progress: EnglishProgress;
  pictures: boolean;
  translationLanguage: UiLanguage;
  onStart: (mode: EverydayExerciseMode) => void;
};

const LessonExerciseCards: FC<LessonExerciseCardsProps> = ({
  lesson,
  progress,
  pictures,
  translationLanguage,
  onStart,
}) => {
  const { t } = useTranslation(everydayFrenchText);
  const dialogueText = useTranslation(dialoguePracticeText);
  const hasVoice = useVoiceAvailability();

  const isEnglish = lesson.language === 'en';
  const exercisesId = `${lesson.id}-exercises`;

  const matchHint = pictures ? 'pictureHint' : 'matchHint';
  const instructions = translator(everydayFrenchText, translationLanguage);
  const dialogueInstructions = translator(dialoguePracticeText, translationLanguage);

  const exerciseCards: {
    mode: EverydayExerciseMode;
    title: string;
    hint: string;
    disabled?: boolean;
  }[] = [
    ...(lesson.listeningPractice?.length
      ? [
          {
            mode: 'listening' as const,
            title: dialogueText.t('listenTitle'),
            hint: dialogueInstructions.t(
              hasVoice(lesson.language ?? 'fr') ? 'listenHint' : 'listenUnavailable'
            ),
            disabled: !hasVoice(lesson.language ?? 'fr'),
          },
        ]
      : []),
    ...(lesson.conversationPractice
      ? [
          {
            mode: 'conversation' as const,
            title: dialogueText.t('conversationTitle'),
            hint: dialogueInstructions.t('conversationHint'),
          },
        ]
      : []),
    ...(lesson.choiceExercise && lesson.choiceExercise.length > 0
      ? [
          {
            mode: 'choice' as const,
            title: t('choiceTitle'),
            hint: instructions.t('choiceHint'),
          },
        ]
      : []),
    ...(lesson.sentenceExercise && lesson.sentenceExercise.length > 0
      ? [
          {
            mode: 'sentence' as const,
            title: t('sentenceTitle'),
            hint: instructions.t('sentenceHint'),
          },
        ]
      : []),
    ...(lesson.spotFixExercise && lesson.spotFixExercise.length > 0
      ? [
          {
            mode: 'spot-fix' as const,
            title: t('spotFixTitle'),
            hint: instructions.t('spotFixHint'),
          },
        ]
      : []),
    {
      mode: 'gaps',
      title: t('gapTitle'),
      hint: instructions.t('gapHint'),
    },
    {
      mode: 'order',
      title: t('orderTitle'),
      hint: instructions.t('orderHint'),
    },
    {
      mode: 'match',
      title: t(pictures ? 'pictureTitle' : 'matchTitle'),
      hint: instructions.t(matchHint),
    },
  ];

  return (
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
              onClick={() => onStart(item.mode)}
              disabled={item.disabled}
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
  );
};

export default LessonExerciseCards;
