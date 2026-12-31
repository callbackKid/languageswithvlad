import { isObject } from './json';

const PREFIX = 'cahier-fr:';

// A raw value still needs validation. Use loadChecked for structured values.
export const load = (key: string): unknown => {
  try {
    const stored = localStorage.getItem(PREFIX + key);

    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

// Reports whether storage accepted the value, including when storage is full or blocked.
export const trySave = (key: string, value: unknown): boolean => {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));

    return true;
  } catch {
    return false;
  }
};

// Best-effort save for callers that do not present a saved status.
export const save = (key: string, value: unknown): void => {
  trySave(key, value);
};

// Session-scoped counterparts for state that should not leak across tabs or survive closing.
export const loadSession = (key: string): unknown => {
  try {
    const stored = sessionStorage.getItem(PREFIX + key);

    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

export const trySaveSession = (key: string, value: unknown): boolean => {
  try {
    sessionStorage.setItem(PREFIX + key, JSON.stringify(value));

    return true;
  } catch {
    return false;
  }
};

// Listen for other tabs writing this key or clearing local storage.
export const watchStorage = (key: string, notify: () => void): (() => void) => {
  const onStorage = (event: StorageEvent) => {
    if ((event.key === PREFIX + key || event.key === null) && event.storageArea === localStorage) {
      notify();
    }
  };

  window.addEventListener('storage', onStorage);

  return () => window.removeEventListener('storage', onStorage);
};

export const remove = (key: string): void => {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // ignore
  }
};

// Whether anything is saved under a key that starts with this prefix ("an2:" for any analysis).
export const hasSavedKey = (prefix: string): boolean => {
  try {
    for (let index = 0; index < localStorage.length; index++) {
      if (localStorage.key(index)?.startsWith(PREFIX + prefix)) {
        return true;
      }
    }

    return false;
  } catch {
    return false;
  }
};

// A saved text; null when there is none or what is kept there isn't a text (damaged, or another shape).
export const loadText = (key: string): string | null => {
  const stored = load(key);

  return typeof stored === 'string' ? stored : null;
};

// A saved list of texts (ticked homework tasks): anything else in it is dropped.
export const loadTexts = (key: string): string[] => {
  const stored = load(key);

  return Array.isArray(stored)
    ? stored.filter((item): item is string => typeof item === 'string')
    : [];
};

/** A saved value passed through a check (a normalizeX or asX function): null when nothing is
    saved, or when what is saved can't be used (an older shape, a value edited by hand). */
export const loadChecked = <T>(key: string, check: (raw: unknown) => T | null): T | null => {
  const stored = load(key);

  if (stored == null) {
    return null;
  }

  try {
    return check(stored);
  } catch {
    return null;
  }
};

type FieldKind = 'string' | 'number';
type Fields<Shape extends Record<string, FieldKind>> = {
  [Key in keyof Shape]: Shape[Key] extends 'string' ? string : number;
};

const hasFields = <Shape extends Record<string, FieldKind>>(
  value: Record<string, unknown>,
  shape: Shape
): value is Fields<Shape> =>
  Object.entries(shape).every(([field, kind]) => typeof value[field] === kind);

/** An object with these fields of these kinds ({ title: 'string', at: 'number' }), or null when
    one is missing or of another kind. Other fields are dropped. */
export const asFields = <Shape extends Record<string, FieldKind>>(
  raw: unknown,
  shape: Shape
): Fields<Shape> | null => {
  if (!isObject(raw)) {
    return null;
  }

  const fields = Object.fromEntries(Object.keys(shape).map((field) => [field, raw[field]]));

  return hasFields(fields, shape) ? fields : null;
};

// The items of a saved list that pass the check; [] when nothing usable is saved.
export const asList = <T>(raw: unknown, check: (item: unknown) => T | null): T[] => {
  return (Array.isArray(raw) ? raw : []).map(check).filter((item): item is T => item !== null);
};
