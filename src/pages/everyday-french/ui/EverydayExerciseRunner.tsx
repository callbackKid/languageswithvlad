import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { FC } from 'react';

import type { UiLanguage } from '@/shared/i18n';
import { translator, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';
import { type MatchPair, Match } from '@/widgets/word-list';

import { everydayFrenchText } from '../i18n/everydayFrench';
import { type EverydayLesson, type EverydayWord, wordTranslation } from '../model/types';
import ConversationExercise from './ConversationExercise';
import DialogueGapExercise from './DialogueGapExercise';
import DialogueListeningExercise from './DialogueListeningExercise';
import grammarStyles from './EnglishGrammar.module.css';
import EnglishQuizExercise, { type EnglishQuizItem } from './EnglishQuizExercise';
import type { NextLessonLink } from './ExerciseOutcome';
import LessonPicture from './LessonPicture';
import OrderDialogueExercise from './OrderDialogueExercise';
import SentenceBuilderExercise from './SentenceBuilderExercise';

export type EverydayExerciseMode =
  | 'choice'
  | 'sentence'
  | 'spot-fix'
  | 'order'
  | 'gaps'
  | 'match'
  | 'listening'
  | 'conversation';

type EverydayExerciseRunnerProps = {
  mode: EverydayExerciseMode;
  lesson: EverydayLesson;
  language: 'en' | 'fr';
  translationLanguage: UiLanguage;
  pictures: boolean;
  matchRound: number;
  selection: readonly EverydayWord[];
  masteredBanner?: string;
  nextLesson?: NextLessonLink;
  onRestartMatch: () => void;
  onComplete?: (mode: EverydayExerciseMode, result: { score: number; total: number }) => void;
  onClose: () => void;
};

const EverydayExerciseRunner: FC<EverydayExerciseRunnerProps> = ({
  mode,
  lesson,
  language,
  translationLanguage,
  pictures,
  matchRound,
  selection,
  masteredBanner,
  nextLesson,
  onRestartMatch,
  onComplete,
  onClose,
}) => {
  const { t } = useTranslation(everydayFrenchText);

  const instructions = translator(everydayFrenchText, translationLanguage);

  const sharedProps = {
    ...(masteredBanner ? { masteredBanner } : {}),
    ...(nextLesson ? { nextLesson } : {}),
  };

  if (mode === 'listening' && lesson.listeningPractice) {
    return (
      <DialogueListeningExercise
        lessonTitle={lesson.title}
        rounds={lesson.listeningPractice}
        language={language}
        translationLanguage={translationLanguage}
        onClose={onClose}
      />
    );
  }

  if (mode === 'conversation' && lesson.conversationPractice) {
    return (
      <ConversationExercise
        lessonTitle={lesson.title}
        scenario={lesson.conversationPractice}
        language={language}
        translationLanguage={translationLanguage}
        onClose={onClose}
      />
    );
  }

  if (mode === 'choice' && lesson.choiceExercise) {
    const items: EnglishQuizItem[] = lesson.choiceExercise.map((item, position) => ({
      id: `choice-${position}`,
      prompt: item.prompt,
      options: item.options,
      answerIndex: item.answerIndex,
      speakText: item.completed,
      explanation: item.explanation,
    }));

    return (
      <EnglishQuizExercise
        title={`${t('choiceTitle')} — ${lesson.title}`}
        hintKey="choiceHint"
        questions={items}
        {...sharedProps}
        onComplete={(result) => onComplete?.('choice', result)}
        onClose={onClose}
      />
    );
  }

  if (mode === 'spot-fix' && lesson.spotFixExercise) {
    const items: EnglishQuizItem[] = lesson.spotFixExercise.map((item, position) => ({
      id: `spot-fix-${position}`,
      mistake: item.mistake,
      options: item.options,
      answerIndex: item.answerIndex,
      speakText: item.options[item.answerIndex],
      explanation: item.explanation,
    }));

    return (
      <EnglishQuizExercise
        title={`${t('spotFixTitle')} — ${lesson.title}`}
        hintKey="spotFixHint"
        questions={items}
        {...sharedProps}
        onComplete={(result) => onComplete?.('spot-fix', result)}
        onClose={onClose}
      />
    );
  }

  if (mode === 'sentence' && lesson.sentenceExercise) {
    return (
      <SentenceBuilderExercise
        lessonTitle={lesson.title}
        questions={lesson.sentenceExercise}
        {...sharedProps}
        onComplete={(result) => onComplete?.('sentence', result)}
        onClose={onClose}
      />
    );
  }

  if (mode === 'order') {
    return (
      <OrderDialogueExercise
        language={language}
        lessonTitle={lesson.title}
        dialogues={lesson.orderDialogues ?? lesson.dialogues}
        {...sharedProps}
        onComplete={(result) => onComplete?.('order', result)}
        onClose={onClose}
      />
    );
  }

  if (mode === 'gaps') {
    return (
      <DialogueGapExercise
        language={language}
        lessonTitle={lesson.title}
        dialogues={lesson.gapDialogues}
        {...sharedProps}
        onComplete={(result) => onComplete?.('gaps', result)}
        onClose={onClose}
      />
    );
  }

  const matchHint = pictures ? 'pictureHint' : 'matchHint';
  const matchPairs: MatchPair[] = selection.map((item) => {
    const translation = wordTranslation(item, translationLanguage);

    return {
      id: item.word,
      a: item.word,
      b: translation,
      ...(pictures &&
        item.picture && {
          visual: (
            <LessonPicture
              picture={item.picture}
              label={translation}
              language={translationLanguage}
            />
          ),
        }),
    };
  });

  const completionExtra =
    masteredBanner || nextLesson ? (
      <>
        {masteredBanner && (
          <p className={grammarStyles['mastered-banner']} role="status">
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>{masteredBanner}</span>
          </p>
        )}
        {nextLesson && (
          <div className="row-actions">
            <a
              className={`btn primary ${grammarStyles['next-lesson-cta']}`}
              href={hrefFor(nextLesson.path)}
              onClick={(event) => followLink(event, nextLesson.path)}
            >
              {t('nextLessonButton', { title: nextLesson.title })}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        )}
      </>
    ) : undefined;

  return (
    <Match
      key={matchRound}
      pairs={matchPairs}
      title={t(pictures ? 'pictureTitle' : 'matchTitle')}
      mode="words"
      hint={<span lang={translationLanguage}>{instructions.t(matchHint)}</span>}
      language={language}
      closeLabel={t('backToTopic')}
      completionExtra={completionExtra}
      onComplete={(result) => onComplete?.('match', result)}
      onClose={onClose}
      onRestart={onRestartMatch}
    />
  );
};

export default EverydayExerciseRunner;
