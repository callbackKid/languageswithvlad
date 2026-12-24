import { type FC, useActionState, useState } from 'react';

import { type Lesson } from '@/entities/lesson';
import { api, ApiError } from '@/shared/api';
import { common, useTranslation } from '@/shared/i18n';
import { documentDate } from '@/shared/lib/dates';
import { Button, Select } from '@/shared/ui/controls';

import styles from './AddToDoc.module.css';

export type DocTarget = {
  docId: string;
  nextLessonNumber: number;
  docWriter: string | null;
};

type AddResult = {
  status: 'idle' | 'done' | 'error';
  message: string;
};

const INITIAL_RESULT: AddResult = { status: 'idle', message: '' };

// "13.11.2026 8 Leçon" and the lines under it, in the format the app reads lessons from.
export const lessonText = (lessonNumber: number, lines: string[]): string => {
  const heading = `${documentDate(new Date())} ${lessonNumber} Leçon`;

  return `\n\n${heading}\n${lines
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n')}\n`;
};

type AddToDocProps = {
  target: DocTarget;
  lines: string[];
  // the document's lessons, oldest first, offered as places for the lines besides a new lesson
  lessons?: Lesson[];
  defaultLesson?: string;
};

/** Appends the lines to the document as a new lesson, or, when lessons are given and one is
    picked, under that lesson; then asks the app to sync. */
const AddToDoc: FC<AddToDocProps> = ({ target, lines, lessons = [], defaultLesson = '' }) => {
  const { t, locale } = useTranslation(common);
  // "" for a new lesson, otherwise the key of the lesson the lines go under
  const [place, setPlace] = useState(() =>
    lessons.some((lesson) => lesson.key === defaultLesson) ? defaultLesson : ''
  );

  const chosen = lessons.find((lesson) => lesson.key === place) ?? null;
  const dateFormat = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' });
  const lessonName = (lesson: Lesson) => lesson.title ?? `${lesson.word} ${lesson.n}`;

  const [result, addAction, isSaving] = useActionState<AddResult>(async () => {
    try {
      if (chosen) {
        await api.append(target.docId, lines.join('\n'), chosen.key);
        window.dispatchEvent(new Event('cahier:doc-changed'));

        return { status: 'done', message: t('addedUnder', { lesson: lessonName(chosen) }) };
      }

      await api.append(target.docId, lessonText(target.nextLessonNumber, lines));
      window.dispatchEvent(new Event('cahier:doc-changed'));

      return { status: 'done', message: t('addedAs', { number: target.nextLessonNumber }) };
    } catch (error) {
      return {
        status: 'error',
        message: error instanceof ApiError ? error.message : t('addFailed'),
      };
    }
  }, INITIAL_RESULT);

  if (!target.docWriter) {
    return <p className="hint">{t('docWriterMissing')}</p>;
  }

  const buttonLabel = (() => {
    if (isSaving) {
      return t('adding');
    }

    if (result.status === 'done') {
      return t('added');
    }

    return chosen
      ? t('addUnder', { lesson: lessonName(chosen) })
      : t('addAsLesson', { number: target.nextLessonNumber });
  })();

  return (
    <form className={`row-actions ${styles['add-to-doc']}`} action={addAction}>
      {lessons.length > 0 && (
        <label className={styles['add-to-doc-place']}>
          <span>{t('addWhere')}</span>
          <Select
            value={place}
            disabled={isSaving || result.status === 'done'}
            onChange={(event) => setPlace(event.target.value)}
          >
            <option value="">{t('asNewLesson', { number: target.nextLessonNumber })}</option>
            {[...lessons].reverse().map((lesson) => (
              <option key={lesson.key} value={lesson.key}>
                {t('underLesson', {
                  lesson: lessonName(lesson),
                  date: dateFormat.format(lesson.date),
                })}
              </option>
            ))}
          </Select>
        </label>
      )}
      <Button type="submit" disabled={isSaving || result.status === 'done' || !lines.length}>
        {buttonLabel}
      </Button>
      {result.message && !isSaving && (
        <span className={'hint' + (result.status === 'error' ? ' err' : '')} role="status">
          {result.message}
        </span>
      )}
    </form>
  );
};

export default AddToDoc;
