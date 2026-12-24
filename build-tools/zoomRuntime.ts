import type { Plugin } from 'vite';

const ZOOM_PACKAGE = '/node_modules/@zoom/meetingsdk/';
const ZOOM_REACT_DOM = '/node_modules/zoom-react-dom/';

// The SDK owns its DOM root. React DOM's client entry also imports its renderer by name,
// so route those imports and the SDK's React imports to the same pinned runtime.
const zoomReactImport = (id: string, importer?: string): string | undefined => {
  if (!importer?.includes(ZOOM_PACKAGE) && !importer?.includes(ZOOM_REACT_DOM)) {
    return;
  }

  if (id === 'react') {
    return 'zoom-react';
  }

  if (id === 'react-dom' || id === 'react-dom/client') {
    return id.replace('react-dom', 'zoom-react-dom');
  }

  return undefined;
};

// Keep the runtime boundary in both the production bundle and Vite's development prebundle.
export const zoomRuntime = (): Plugin => ({
  name: 'zoom-runtime',
  enforce: 'pre',
  resolveId(id, importer, options) {
    const alias = zoomReactImport(id, importer);

    if (alias) {
      return this.resolve(alias, importer, { ...options, skipSelf: true });
    }

    return null;
  },
  config: () => ({
    optimizeDeps: {
      exclude: ['@zoom/meetingsdk', '@zoom/meetingsdk/embedded'],
      include: ['zoom-react', 'zoom-react-dom', 'zoom-react-dom/client'],
      esbuildOptions: {
        plugins: [
          {
            name: 'zoom-runtime',
            setup(build) {
              build.onResolve(
                { filter: /^react(?:-dom)?$/ },
                ({ path, importer, resolveDir, kind }) => {
                  const alias = zoomReactImport(path, importer);

                  if (alias) {
                    return build.resolve(alias, { importer, resolveDir, kind });
                  }

                  return undefined;
                }
              );
            },
          },
        ],
      },
    },
  }),
});
