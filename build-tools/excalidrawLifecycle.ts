import { readFile } from 'node:fs/promises';

import type { Plugin } from 'vite';

const ENTRY = /[/\\]@excalidraw[/\\]excalidraw[/\\]dist[/\\](dev|prod)[/\\]index\.js$/;
const PLUGIN_NAME = 'excalidraw-pagehide';

// Excalidraw 0.18.1 uses unload to reset keyboard state. Keep its separate beforeunload prompts.
const replaceUnloadListener = (source: string) => {
  const updated = source.replace(
    /(\bwindow,\s*)"unload"(?:\s*\/\* UNLOAD \*\/)?(?=,\s*this\.onUnload\b)/,
    '$1"pagehide"'
  );

  if (updated === source) {
    console.warn('Excalidraw’s unload listener changed. Review the pagehide workaround.');
  }

  return updated;
};

// Vite prebundles the editor with esbuild in development, before transform hooks can run.
export const excalidrawLifecycle = (): Plugin => ({
  name: PLUGIN_NAME,
  enforce: 'pre',
  transform(source, id) {
    return ENTRY.test(id) ? replaceUnloadListener(source) : null;
  },
  config: () => ({
    optimizeDeps: {
      esbuildOptions: {
        plugins: [
          {
            name: PLUGIN_NAME,
            setup(build) {
              build.onLoad({ filter: ENTRY }, async ({ path }) => ({
                contents: replaceUnloadListener(await readFile(path, 'utf8')),
                loader: 'js',
              }));
            },
          },
        ],
      },
    },
  }),
});
