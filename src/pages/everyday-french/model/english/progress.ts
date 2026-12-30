import {
  type CourseProgress,
  MASTERY_EXERCISES,
  createCourseProgressStore,
  hasPassedExercise,
  isLessonMastered,
  passedExerciseCount,
} from '@/widgets/course-roadmap';

export type EnglishProgress = CourseProgress;

const store = createCourseProgressStore('english-roadmap-progress');

export const useEnglishProgress = store.useProgress;
export const recordEnglishExerciseResult = store.recordExerciseResult;

export { MASTERY_EXERCISES, hasPassedExercise, isLessonMastered, passedExerciseCount };
