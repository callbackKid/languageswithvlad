import { dayKey } from '@/shared/lib/dates';
import { asObject } from '@/shared/lib/json';
import { isOneOf } from '@/shared/lib/util';

// Calendar days until the next vocabulary review, capped at a monthly review.
const INTERVALS = [1, 3, 7, 14, 30] as const;
type Interval = (typeof INTERVALS)[number];
export type Review = { due: string; interval: Interval };

const schedule = (answeredAt: number, interval: Interval): Review => {
  const date = new Date(answeredAt);
  date.setDate(date.getDate() + interval);

  return { due: dayKey(date), interval };
};

// Older progress has only the last answer time. A manually starred word may have no answers yet.
export const readReview = (raw: unknown, last: number): Review | undefined => {
  const { due, interval } = asObject(raw);

  if (
    isOneOf(INTERVALS, interval) &&
    typeof due === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(due) &&
    dayKey(new Date(due + 'T12:00:00')) === due
  ) {
    return { due, interval };
  }

  return last > 0 && Number.isFinite(new Date(last).getTime())
    ? schedule(last, INTERVALS[0])
    : undefined;
};

export const nextReview = (
  previous: Review | undefined,
  correct: boolean,
  answeredAt: number
): Review => {
  if (!previous || !correct) {
    return schedule(answeredAt, INTERVALS[0]);
  }

  if (previous.due > dayKey(new Date(answeredAt))) {
    return previous;
  }

  const next = INTERVALS.indexOf(previous.interval) + 1;

  return schedule(answeredAt, INTERVALS[next] ?? previous.interval);
};
