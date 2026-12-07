import { load, save } from '@/shared/lib/storage';

/* How Lesson history shows its list of lessons on a wide screen: a column beside the lesson or a
   row above it, open or folded. Both are kept on this device; a phone always shows a row. */

export const LESSON_LIST_VIEWS = ['column', 'row'] as const;
export type LessonListView = (typeof LESSON_LIST_VIEWS)[number];

const VIEW_KEY = 'lessons-view';
const OPEN_KEY = 'lessons-open';

export const readListView = (): LessonListView => {
  const stored = load<unknown>(VIEW_KEY);
  return LESSON_LIST_VIEWS.find((view) => view === stored) ?? 'column';
};

export const saveListView = (view: LessonListView) => save(VIEW_KEY, view);

export const readListOpen = (): boolean => load<unknown>(OPEN_KEY) !== false;

export const saveListOpen = (open: boolean) => save(OPEN_KEY, open);
