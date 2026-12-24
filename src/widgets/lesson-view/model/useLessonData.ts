import { useEffect, useRef, useState } from 'react';

import {
  type Analysis,
  type Lesson,
  type LessonExtras,
  analysisKey,
  languageOfLesson,
  localParse,
  normalizeAnalysis,
  normalizeExtras,
  readAnalysis,
} from '@/entities/lesson';
import { api, ApiError } from '@/shared/api';
import { resolveTranslationLanguage } from '@/shared/config';
import { type UiLanguage, common, translator } from '@/shared/i18n';
import { requestOnce } from '@/shared/lib/once';
import { loadChecked, save } from '@/shared/lib/storage';

export type LessonAnalysisCallback = (
  lesson: Pick<Lesson, 'key' | 'hash'>,
  analysis: Analysis,
  translateTo: UiLanguage,
  uiLanguage: UiLanguage
) => void;

export const useLessonAnalysis = ({
  lesson,
  hasClaude,
  translateTo,
  uiLanguage,
  onAnalysis,
}: {
  lesson: Lesson;
  hasClaude: boolean;
  translateTo: UiLanguage;
  uiLanguage: UiLanguage;
  onAnalysis: LessonAnalysisCallback | undefined;
}) => {
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const pendingRefresh = useRef<{ key: string }>(undefined);

  const identity = `${lesson.hash}:${translateTo}:${uiLanguage}`;
  const headingLanguage = languageOfLesson(lesson);

  const refresh = () => {
    pendingRefresh.current = { key: identity };
    setAttempt((previous) => previous + 1);
  };

  const retry = () => setAttempt((previous) => previous + 1);

  // Analyses are cached by lesson hash and effective translation language: editing a lesson or
  // switching translation language triggers a fresh preparation.
  useEffect(() => {
    let alive = true;
    const activeRefresh =
      pendingRefresh.current?.key === identity ? pendingRefresh.current : undefined;
    const cached = activeRefresh ? null : readAnalysis(lesson.hash, translateTo, uiLanguage);

    if (cached) {
      setAnalysis(cached);
      setState('ready');

      return;
    }

    if (!hasClaude) {
      setAnalysis(localParse(lesson.body, headingLanguage));
      setState('ready');

      return;
    }

    setAnalysis((previous) =>
      previous && !previous.local ? previous : localParse(lesson.body, headingLanguage)
    );
    setState('loading');
    api
      .analyze(lesson.body, !!activeRefresh)
      .then((raw) => {
        const prepared = normalizeAnalysis(raw);
        const target = resolveTranslationLanguage(translateTo, uiLanguage, prepared.language);

        if (alive || !readAnalysis(lesson.hash, translateTo, uiLanguage)) {
          save(analysisKey(lesson.hash, target), prepared);
        }

        if (alive) {
          onAnalysis?.({ key: lesson.key, hash: lesson.hash }, prepared, translateTo, uiLanguage);
          setAnalysis(prepared);
          setState('ready');
        }
      })
      .catch((failure: unknown) => {
        if (alive) {
          setState('error');
          // Read at failure time so the effect does not depend on the UI translation helper.
          setError(
            failure instanceof ApiError ? failure.message : translator(common).t('unreadable')
          );
        }
      })
      .finally(() => {
        if (pendingRefresh.current === activeRefresh) {
          pendingRefresh.current = undefined;
        }
      });

    return () => {
      alive = false;
    };
  }, [
    identity,
    lesson.hash,
    lesson.key,
    lesson.body,
    headingLanguage,
    hasClaude,
    attempt,
    onAnalysis,
    translateTo,
    uiLanguage,
  ]);

  return { analysis, state, error, headingLanguage, refresh, retry };
};

export const useLessonExtras = ({
  lesson,
  wantsExtras,
  hasClaude,
  uiLanguage,
}: {
  lesson: Lesson;
  wantsExtras: boolean;
  hasClaude: boolean;
  uiLanguage: UiLanguage;
}) => {
  const extrasKey = `extras:${lesson.hash}:${uiLanguage}`;

  const [extras, setExtras] = useState<LessonExtras | null>(() =>
    loadChecked(extrasKey, normalizeExtras)
  );
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const pendingRefresh = useRef<{ key: string }>(undefined);

  const refresh = () => {
    pendingRefresh.current = { key: extrasKey };
    setAttempt((previous) => previous + 1);
  };

  useEffect(() => {
    const activeRefresh =
      pendingRefresh.current?.key === extrasKey ? pendingRefresh.current : undefined;
    const cached = activeRefresh ? null : loadChecked(extrasKey, normalizeExtras);
    setExtras(cached);
    setState('idle');

    if (cached || !wantsExtras || !hasClaude) {
      return;
    }

    let alive = true;
    setState('loading');
    // Coalesce in-flight reads so leaving and returning to the tab does not pay twice.
    void requestOnce(extrasKey, () => api.lessonExtras(lesson.body, uiLanguage, !!activeRefresh))
      .then((raw) => {
        const read = normalizeExtras(raw);
        save(extrasKey, read);

        if (alive) {
          setExtras(read);
          setState('idle');
        }
      })
      .catch((failure: unknown) => {
        if (!alive) {
          return;
        }

        setState('error');
        setError(
          failure instanceof ApiError ? failure.message : translator(common).t('unreadable')
        );
      })
      .finally(() => {
        if (pendingRefresh.current === activeRefresh) {
          pendingRefresh.current = undefined;
        }
      });

    return () => {
      alive = false;
    };
  }, [extrasKey, lesson.body, wantsExtras, hasClaude, attempt, uiLanguage]);

  return { extrasKey, extras, state, error, refresh };
};
