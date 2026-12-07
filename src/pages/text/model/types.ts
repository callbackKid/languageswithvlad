import { type PhotoItem, type Word } from '@/entities/word';
import { type Language } from '@/shared/config';

export interface TextStudy {
  title: string;
  words: Word[];
  questions: { question: string; ru: string }[];
  statements: { text: string; ru: string; correct: boolean; why: string }[];
}

export interface ReaderText {
  id: string;
  title: string;
  text: string;
  // when it was pasted
  at: number;
  // known once Claude has read any part of it
  language?: Language;
  // words and phrases the student asked about, newest first
  notes: PhotoItem[];
  // the translation, one item per paragraph, in the translation language of the time
  translation?: string[];
  study?: TextStudy;
}
