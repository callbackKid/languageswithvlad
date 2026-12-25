import { useSyncExternalStore } from 'react';

import { loadChecked, save } from '@/shared/lib/storage';

// Shared toggle for colour-coding French sounds and crossing out silent letters.
const SOUND_COLOURS_KEY = 'phonetics-sound-colours';

const listeners = new Set<() => void>();

const read = (): boolean =>
  loadChecked(SOUND_COLOURS_KEY, (value) => (typeof value === 'boolean' ? value : null)) ?? false;

let current = read();

const subscribe = (listener: () => void) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

const getSoundColours = (): boolean => current;

export const setSoundColours = (enabled: boolean): void => {
  if (enabled === current) {
    return;
  }

  current = enabled;
  save(SOUND_COLOURS_KEY, enabled);

  for (const listener of listeners) {
    listener();
  }
};

export const useSoundColours = (): boolean =>
  useSyncExternalStore(subscribe, getSoundColours, getSoundColours);
