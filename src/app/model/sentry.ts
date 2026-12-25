import { captureEvent, defaultStackParser, init } from '@sentry/browser';

let initialized = false;

export const captureError = (dsn: string, error: unknown, source: string) => {
  if (!initialized) {
    init({ dsn, defaultIntegrations: false, dataCollection: { userInfo: false } });
    initialized = true;
  }

  // Error messages and page URLs can contain lesson text and private document links.
  const stack = error instanceof Error ? error.stack : undefined;
  const frames = defaultStackParser(stack ?? '').flatMap(({ filename, lineno, colno }) => {
    if (
      lineno === undefined ||
      colno === undefined ||
      !filename?.startsWith(window.location.origin + '/assets/')
    ) {
      return [];
    }

    const path = new URL(filename).pathname;

    return /^\/assets\/[\w.-]+\.js$/.test(path)
      ? [{ filename: path, lineno, colno, in_app: true }]
      : [];
  });

  captureEvent({
    level: 'error',
    exception: { values: [{ type: source, value: source, stacktrace: { frames } }] },
  });
};
