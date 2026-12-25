type ErrorSource = 'React render' | 'Language startup' | 'Uncaught error' | 'Unhandled rejection';

const configuredDsn: unknown = import.meta.env.VITE_SENTRY_DSN;
const DSN = import.meta.env.PROD && typeof configuredDsn === 'string' ? configuredDsn.trim() : '';

export const reportError = (error: unknown, source: ErrorSource) => {
  if (!DSN) {
    return;
  }

  void import('./sentry')
    .then(({ captureError }) => captureError(DSN, error, source))
    .catch(() => {
      // A blocked monitoring request must never trigger another unhandled rejection.
    });
};

if (DSN) {
  window.addEventListener('error', (event) => reportError(event.error, 'Uncaught error'));
  window.addEventListener('unhandledrejection', (event) =>
    reportError(event.reason, 'Unhandled rejection')
  );
}
