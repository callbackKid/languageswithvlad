/* global document, localStorage, window */
// Set the theme before first paint so a dark screen never flashes white.
// src/shared/config/settings.ts keeps it up to date afterwards; keep the two in step.
(() => {
  let theme;

  try {
    theme = (JSON.parse(localStorage.getItem('cahier-fr:settings') || 'null') || {}).theme;
  } catch {
    // unreadable settings: follow the system
  }

  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const dark = theme === 'dark' || (theme !== 'light' && systemDark);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  const meta = document.querySelector('meta[name="theme-color"]');

  if (meta) {
    meta.setAttribute('content', dark ? '#191919' : '#ffffff');
  }
})();
