import { loadSession, trySaveSession } from '@/shared/lib/storage';

const RELOAD_KEY = 'chunk-reload';
const RELOAD_COOLDOWN_MS = 30_000;

// Reload at most once per cooldown window when a new deploy removes an older tab's chunks.
export const reloadForStaleAssets = (): boolean => {
  if (!navigator.onLine) {
    return false;
  }

  const now = Date.now();
  const lastAttempt = loadSession(RELOAD_KEY);

  if (typeof lastAttempt === 'number' && now - lastAttempt < RELOAD_COOLDOWN_MS) {
    return false;
  }

  // Stop if session storage is blocked, so a persistent failure cannot reload in a loop.
  if (!trySaveSession(RELOAD_KEY, now)) {
    return false;
  }

  window.location.reload();

  return true;
};

export const installChunkReloadHandler = () => {
  window.addEventListener('vite:preloadError', (event) => {
    if (reloadForStaleAssets()) {
      event.preventDefault();
    }
  });
};
