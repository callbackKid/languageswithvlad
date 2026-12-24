import { type FC, lazy, Suspense } from 'react';

import { asSavedBoard, visibleBoardElements } from '@/entities/board';
import { isDark, useSettings } from '@/shared/config';
import { paper, useTranslation } from '@/shared/i18n';
import { dayKey } from '@/shared/lib/dates';
import { loadChecked, loadText } from '@/shared/lib/storage';

import styles from './LessonDrawings.module.css';
import lessonStyles from './LessonView.module.css';

const BoardPicture = lazy(() => import('./BoardPicture'));

type LessonDrawingsProps = {
  docId: string;
  date: Date;
};

/** What was drawn on the board and written in lesson mode on the day of this lesson, as this
    device saved it (src/pages/call/ui/LessonMode.tsx keeps both per day). */
const LessonDrawings: FC<LessonDrawingsProps> = ({ docId, date }) => {
  const { t } = useTranslation(paper);
  const settings = useSettings();

  const day = dayKey(date);
  const boardKey = `board:${docId}:${day}`;
  const board = loadChecked(boardKey, asSavedBoard);
  const callNotes = loadText(`call-notes:${docId}:${day}`) ?? '';
  const hasBoard = !!board && visibleBoardElements(board.elements).length > 0;

  if (!hasBoard && !callNotes.trim()) {
    return null;
  }

  return (
    <section className={styles['lesson-drawings']}>
      <p className="hint">{t('drawingsHint')}</p>
      {hasBoard && (
        <>
          <h3>{t('boardOfLesson')}</h3>
          <Suspense fallback={<p className="hint">{t('loadingPicture')}</p>}>
            <BoardPicture
              boardKey={boardKey}
              board={board}
              dark={isDark(settings)}
              label={t('boardOfLesson')}
            />
          </Suspense>
        </>
      )}
      {callNotes.trim() && (
        <>
          <h3>{t('callNotesOfLesson')}</h3>
          <pre className={lessonStyles.source}>{callNotes}</pre>
        </>
      )}
    </section>
  );
};

export default LessonDrawings;
