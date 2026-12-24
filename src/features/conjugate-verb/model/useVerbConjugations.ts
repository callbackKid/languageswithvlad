import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { fetchConjugation, readConjugation } from '@/entities/lesson';
import { type Conjugation, type VerbRef, verbIdentity, verbLanguageOf } from '@/entities/verb';
import { resolveTranslationLanguage, useSettings } from '@/shared/config';
import { type UiLanguage, useUiLanguage } from '@/shared/i18n';

type RequestState =
  | { state: 'loading' }
  | { state: 'unavailable' }
  | { state: 'error'; error: unknown; fresh: boolean };

type Entry = {
  table: Conjugation | undefined;
  request?: RequestState;
};

const tableIdentity = (verb: VerbRef, translation: UiLanguage) =>
  `${verbIdentity(verb)}:${translation}`;

// Keeps request state and tables separate for each verb and effective translation language.
export const useVerbConjugations = (verbs: VerbRef[], hasClaude: boolean) => {
  const { translateTo } = useSettings();
  const uiLanguage = useUiLanguage();
  const translationOf = useCallback(
    (language: VerbRef['language']) =>
      resolveTranslationLanguage(translateTo, uiLanguage, language),
    [translateTo, uiLanguage]
  );
  const cached = useMemo(() => {
    const tables = new Map<string, Conjugation>();

    for (const verb of verbs) {
      const language = verbLanguageOf(verb);
      const translation = translationOf(language);
      const table = readConjugation(verb.inf, language, translation);

      if (table) {
        tables.set(tableIdentity(verb, translation), table);
      }
    }

    return tables;
  }, [verbs, translationOf]);

  const [entries, setEntries] = useState<Record<string, Entry>>({});
  const pending = useRef(new Set<string>());
  const isMounted = useRef(false);
  useEffect(() => {
    isMounted.current = true;

    return () => {
      isMounted.current = false;
    };
  }, []);

  const lookup = (verb: VerbRef): Entry => {
    const key = tableIdentity(verb, translationOf(verbLanguageOf(verb)));
    const entry = entries[key];

    return { ...entry, table: entry?.table ?? cached.get(key) };
  };

  const load = useCallback(
    async (verb: VerbRef, fresh = false) => {
      const language = verbLanguageOf(verb);
      const translation = translationOf(language);
      const key = tableIdentity(verb, translation);

      if (pending.current.has(key)) {
        return;
      }

      const cached =
        entries[key]?.table ?? readConjugation(verb.inf, language, translation) ?? undefined;

      if (!fresh && cached) {
        if (!entries[key]?.table || entries[key]?.request) {
          setEntries((previous) => ({ ...previous, [key]: { table: cached } }));
        }

        return;
      }

      if (!hasClaude) {
        setEntries((previous) => ({
          ...previous,
          [key]: { table: cached, request: { state: 'unavailable' } },
        }));

        return;
      }

      pending.current.add(key);
      setEntries((previous) => ({
        ...previous,
        [key]: { table: cached, request: { state: 'loading' } },
      }));

      try {
        const table = await fetchConjugation(verb, fresh, translation);

        if (isMounted.current) {
          setEntries((previous) => ({ ...previous, [key]: { table } }));
        }
      } catch (error) {
        if (isMounted.current) {
          setEntries((previous) => ({
            ...previous,
            [key]: { table: cached, request: { state: 'error', error, fresh } },
          }));
        }
      } finally {
        pending.current.delete(key);
      }
    },
    [entries, hasClaude, translationOf]
  );

  return { lookup, load, translationOf };
};
