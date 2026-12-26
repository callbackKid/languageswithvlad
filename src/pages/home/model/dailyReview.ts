import { pickWords } from '@/entities/lesson';
import { type Progress, type Word, wordStatOf } from '@/entities/word';

export const dailyReview = (words: Word[], progress: Progress, today: string) => {
  const due: { word: Word; date: string }[] = [];
  const fresh: Word[] = [];
  const extra: Word[] = [];

  for (const word of words) {
    if (!word.fr.trim() || !word.ru.trim()) {
      continue;
    }

    const review = wordStatOf(progress, word)?.review;

    if (!review) {
      fresh.push(word);
    } else if (review.due <= today) {
      due.push({ word, date: review.due });
    } else {
      extra.push(word);
    }
  }

  const choose = (count: number): Word[] => {
    const chosen = [...due]
      .sort((first, second) => first.date.localeCompare(second.date))
      .slice(0, count)
      .map((item) => item.word);

    if (chosen.length < count) {
      chosen.push(...pickWords(fresh, progress, count - chosen.length));
    }

    if (chosen.length < count) {
      chosen.push(...pickWords(extra, progress, count - chosen.length));
    }

    return chosen;
  };

  return { dueCount: due.length, choose };
};
