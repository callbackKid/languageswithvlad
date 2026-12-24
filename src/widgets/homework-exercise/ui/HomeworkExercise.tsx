import { type FC, useEffect, useState } from 'react';

import { type HomeworkItem, writingKey } from '@/entities/homework';
import {
  type Bank,
  type Lesson,
  buildQuiz,
  fetchConjugation,
  lessonWords,
  pickWords,
  readConjugation,
  usePreparedLesson,
  verbForms,
} from '@/entities/lesson';
import { type Conjugation } from '@/entities/verb';
import { type Word, getProgress } from '@/entities/word';
import { GapFill } from '@/features/gap-fill';
import { WordQuiz } from '@/features/quiz';
import { WritingTask } from '@/features/writing-task';
import { type Language, type VerbLanguage, isVerbLanguage, languageOfTense } from '@/shared/config';
import { homework as homeworkText, useTranslation } from '@/shared/i18n';
import { shuffle } from '@/shared/lib/util';
import WaitingFact from '@/shared/ui/WaitingFact';

const ROUND = 10;
const VERB_FORMS = 12;

type DirectWordsExerciseProps = {
  lesson: Lesson;
  gaps: boolean;
  words: Word[];
  pool: Word[];
  onClose: () => void;
  onDone: () => void;
};

const DirectWordsExercise: FC<DirectWordsExerciseProps> = ({
  lesson,
  gaps,
  words,
  pool,
  onClose,
  onDone,
}) => {
  const { t } = useTranslation(homeworkText);
  const [round, setRound] = useState(0);

  const title = gaps ? t('gapsTitle', { n: lesson.n }) : t('wordsTitle', { n: lesson.n });

  if (gaps && words.length) {
    return (
      <GapFill
        key={round}
        words={words}
        onClose={onClose}
        onRestart={() => setRound((previous) => previous + 1)}
        onRoundEnd={onDone}
      />
    );
  }

  return (
    <WordQuiz
      title={title}
      closeLabel={t('backToHomework')}
      onClose={onClose}
      empty={t('noWords', { n: lesson.n })}
      onRoundEnd={onDone}
      // wrong answers come from every lesson when available, so a short lesson still gets four choices
      make={() =>
        buildQuiz(pickWords(words, getProgress(), ROUND), pool.length >= 4 ? pool : words)
      }
    />
  );
};

type BankWordsExerciseProps = {
  lesson: Lesson;
  gaps: boolean;
  bank: Bank;
  hasClaude: boolean;
  onClose: () => void;
  onDone: () => void;
};

const BankWordsExercise: FC<BankWordsExerciseProps> = ({
  lesson,
  gaps,
  bank,
  hasClaude,
  onClose,
  onDone,
}) => {
  const { t } = useTranslation(homeworkText);
  const preparing = usePreparedLesson(lesson, bank, hasClaude);

  const words = lessonWords(lesson, bank, hasClaude);

  if (preparing) {
    return (
      <WaitingFact language={words[0]?.language}>{t('preparing', { n: lesson.n })}</WaitingFact>
    );
  }

  return (
    <DirectWordsExercise
      lesson={lesson}
      gaps={gaps}
      words={words}
      pool={bank.words}
      onClose={onClose}
      onDone={onDone}
    />
  );
};

type VerbsExerciseProps = {
  item: HomeworkItem;
  language: VerbLanguage;
  hasClaude: boolean;
  onClose: () => void;
  onDone: () => void;
};

/** "verbes être, avoir — présent": forms of those verbs in that tense (in every tense when none
    is named). Tables the device doesn't have are asked from Claude. */
const VerbsExercise: FC<VerbsExerciseProps> = ({ item, language, hasClaude, onClose, onDone }) => {
  const { t } = useTranslation(homeworkText);

  const verbs = item.verbs ?? [];
  // "presente" names a tense in three languages: only the lesson's counts
  const tenses = (item.tenses ?? []).filter((name) => languageOfTense(name) === language);

  const [tables, setTables] = useState<Conjugation[] | null>(null);
  const [failed, setFailed] = useState<string[]>([]);

  // one text, so the effect sees the same verbs as the same value on every render
  const verbList = verbs.join('\n');

  useEffect(() => {
    let alive = true;
    void Promise.all(
      verbList.split('\n').map(async (verb) => {
        // without Claude only a saved table can be used
        if (!hasClaude) {
          return readConjugation(verb, language) ?? verb;
        }

        try {
          return await fetchConjugation({ inf: verb, ru: '', language });
        } catch {
          return verb;
        }
      })
    ).then((results) => {
      if (!alive) {
        return;
      }

      setTables(results.filter((result): result is Conjugation => typeof result !== 'string'));
      setFailed(results.filter((result): result is string => typeof result === 'string'));
    });

    return () => {
      alive = false;
    };
  }, [verbList, hasClaude, language]);

  if (!tables) {
    return <WaitingFact language={language}>{t('loadingVerbs')}</WaitingFact>;
  }

  return (
    <>
      {failed.length > 0 && (
        <p className="field-error" role="alert">
          {t('verbsFailed', { verbs: failed.join(', ') })}
        </p>
      )}
      <WordQuiz
        title={t('verbsTitle', { verbs: verbs.join(', ') })}
        closeLabel={t('backToHomework')}
        onClose={onClose}
        onRoundEnd={onDone}
        make={() =>
          buildQuiz(
            [],
            [],
            shuffle(
              tables
                .flatMap((table) => verbForms(table, tenses.length ? tenses : undefined))
                .filter((form) => !form.negative)
            ).slice(0, VERB_FORMS)
          )
        }
      />
    </>
  );
};

type HomeworkExerciseProps = {
  item: HomeworkItem;
  lesson: Lesson;
  lessons?: Lesson[];
  bank?: Bank;
  fallbackWords?: Word[];
  language: Language;
  docId: string;
  hasClaude: boolean;
  onClose: () => void;
  onDone: () => void;
};

/** Runs the exercise for one homework task (words, gaps, verbs or writing), shared by Home
    and the Homework tab of a lesson. */
const HomeworkExercise: FC<HomeworkExerciseProps> = ({
  item,
  lesson,
  lessons = [],
  bank,
  fallbackWords = [],
  language,
  docId,
  hasClaude,
  onClose,
  onDone,
}) => {
  if (item.kind === 'writing') {
    return (
      <WritingTask
        task={item.text}
        language={language}
        storageKey={writingKey(docId, lesson.key, item.text)}
        hasClaude={hasClaude}
        onClose={onClose}
        onChecked={onDone}
      />
    );
  }

  if (item.kind === 'verbs' && isVerbLanguage(language)) {
    return (
      <VerbsExercise
        item={item}
        // the lesson's language: a tense name alone can mislead ("condicional" is Spanish and Portuguese)
        language={language}
        hasClaude={hasClaude}
        onClose={onClose}
        onDone={onDone}
      />
    );
  }

  // "mots de la leçon 5": the newest lesson with that number; otherwise the homework's own
  const targetLesson =
    (item.lessonNumber !== undefined &&
      [...lessons].reverse().find((candidate) => candidate.n === item.lessonNumber)) ||
    lesson;

  if (bank) {
    return (
      <BankWordsExercise
        lesson={targetLesson}
        gaps={item.kind === 'gaps'}
        bank={bank}
        hasClaude={hasClaude}
        onClose={onClose}
        onDone={onDone}
      />
    );
  }

  return (
    <DirectWordsExercise
      lesson={targetLesson}
      gaps={item.kind === 'gaps'}
      words={fallbackWords}
      pool={fallbackWords}
      onClose={onClose}
      onDone={onDone}
    />
  );
};

export default HomeworkExercise;
