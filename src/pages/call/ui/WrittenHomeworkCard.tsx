import type { FC } from 'react';

import {
  type Writing,
  homeworkItems,
  normalizeWriting,
  readItem,
  writingKey,
} from '@/entities/homework';
import { type Lesson, languageOfLesson, readLessonLanguage } from '@/entities/lesson';
import { WritingResult } from '@/features/writing-task';
import { homework as homeworkText, useTranslation } from '@/shared/i18n';
import { loadChecked } from '@/shared/lib/storage';
import CallCard from '@/shared/ui/CallCard';

import styles from './WrittenHomeworkCard.module.css';

type WrittenHomeworkCardProps = {
  lesson: Lesson | null;
  docId: string;
};

/** The student's answers to the previous lesson's written tasks, as Claude corrected them, for
    the teacher to go over on the shared screen. Kept on the student's device, so shown there. */
const WrittenHomeworkCard: FC<WrittenHomeworkCardProps> = ({ lesson, docId }) => {
  const { t } = useTranslation(homeworkText);

  if (!lesson) {
    return null;
  }

  const language = readLessonLanguage(lesson.hash) ?? languageOfLesson(lesson);
  const written = homeworkItems(lesson.body)
    .map(readItem)
    .filter((item) => item.kind === 'writing')
    .map((item) => loadChecked(writingKey(docId, lesson.key, item.text), normalizeWriting))
    .filter((writing): writing is Writing => !!writing?.text.trim());

  if (!written.length) {
    return null;
  }

  return (
    <CallCard id="written" title={t('writtenTitle')} className={styles['written-homework']}>
      <p className="hint">{t('writtenHint', { n: lesson.n })}</p>
      {written.map((writing) => (
        <details key={writing.task}>
          <summary>
            <span lang={language}>{writing.task}</span>
            <span className="count">
              {writing.check
                ? t('mistakesTitle', { count: writing.check.mistakes.length })
                : t('notChecked')}
            </span>
          </summary>
          {writing.check ? (
            <WritingResult check={writing.check} language={language} />
          ) : (
            <p className={styles['written-answer']} lang={language}>
              {writing.text}
            </p>
          )}
        </details>
      ))}
    </CallCard>
  );
};

export default WrittenHomeworkCard;
