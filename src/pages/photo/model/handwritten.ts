import { type Lesson } from '@/entities/lesson';
import { asFields, asList, load } from '@/shared/lib/storage';
import { hash } from '@/shared/lib/util';

export type PaperSource = 'handwritten' | 'textbook';

export const PAPER_SOURCES: Record<PaperSource, { storageKey: string; keyPrefix: string }> = {
  handwritten: { storageKey: 'handwritten', keyPrefix: 'hw-' },
  textbook: { storageKey: 'textbook', keyPrefix: 'tb-' },
};

export type HandwrittenLesson = {
  id: string;
  title: string;
  text: string;
  at: number;
};

export const loadHandwrittenLessons = (storageKey: string): HandwrittenLesson[] =>
  asList(load<unknown>(storageKey), (raw) =>
    asFields(raw, { id: 'string', title: 'string', text: 'string', at: 'number' })
  );

export const toHandwrittenLesson = (
  entry: HandwrittenLesson,
  position: number,
  source: PaperSource,
  name: string
): Lesson => ({
  key: PAPER_SOURCES[source].keyPrefix + entry.id,
  n: position + 1,
  word: 'Leçon',
  date: new Date(entry.at),
  body: entry.text,
  hash: hash(entry.text),
  title: entry.title || `${name} ${position + 1}`,
});
