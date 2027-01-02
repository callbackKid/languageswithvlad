import { useEffect, useState } from 'react';

import { type UiLanguage } from './core';

type ResourceResult<T> =
  | { language: UiLanguage; attempt: number; kind: 'ready'; data: T }
  | { language: UiLanguage; attempt: number; kind: 'error' };

// Loads a per-language lazy chunk on demand, caching each language in memory with retry on failure.
export const useLocalizedResource = <T>(
  language: UiLanguage,
  load: (language: UiLanguage) => Promise<T>,
  cache: Map<UiLanguage, T>
): { data: T | null; failed: boolean; retry: () => void } => {
  const cached = cache.get(language);

  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<ResourceResult<T> | null>(null);

  useEffect(() => {
    if (cached !== undefined) {
      return;
    }

    let alive = true;

    void load(language)
      .then((data) => {
        cache.set(language, data);

        if (alive) {
          setResult({ language, attempt, kind: 'ready', data });
        }
      })
      .catch(() => {
        if (alive) {
          setResult({ language, attempt, kind: 'error' });
        }
      });

    return () => {
      alive = false;
    };
  }, [attempt, cache, cached, language, load]);

  const current =
    result && result.language === language && result.attempt === attempt ? result : null;
  const data = cached ?? (current?.kind === 'ready' ? current.data : null);
  const failed = cached === undefined && current?.kind === 'error';

  const retry = () => setAttempt((previous) => previous + 1);

  return { data, failed, retry };
};
