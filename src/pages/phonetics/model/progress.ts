import {
  type CourseProgress,
  MASTERY_EXERCISES,
  createCourseProgressStore,
  hasPassedExercise,
  isLessonMastered,
  passedExerciseCount,
} from '@/widgets/course-roadmap';

export type PhoneticsProgress = CourseProgress;

const store = createCourseProgressStore('phonetics-progress');

export const usePhoneticsProgress = store.useProgress;
export const recordExerciseResult = store.recordExerciseResult;

export { MASTERY_EXERCISES, hasPassedExercise, isLessonMastered, passedExerciseCount };
