import './styles.css';
import '@/shared/ui/HomeworkList.css';
import '@/shared/ui/OpenLink.css';
import '@/shared/ui/PdfPages.css';
import '@/shared/ui/Exercise.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { setRemovedDoc } from '@/entities/lesson';
import { setProgressDoc } from '@/entities/word';
import { getUiStartupError, prepareUiLanguage } from '@/shared/i18n';
import { Button, Note } from '@/shared/ui/controls';

import App from './App';
import ErrorBoundary from './ErrorBoundary';
import { preloadSecondaryPage } from './lazyPages';
import { installChunkReloadHandler, reloadForStaleAssets } from './model/chunkReload';
import { reportError } from './model/errorReporting';
import { initializeDocumentId } from './model/useDocumentSync';

installChunkReloadHandler();

const root = document.getElementById('root');

if (!root) {
  throw new Error('index.html has no #root element');
}

const appRoot = createRoot(root);
const docId = initializeDocumentId();
setProgressDoc(docId);
setRemovedDoc(docId);
preloadSecondaryPage(window.location.pathname);

const start = async () => {
  try {
    await prepareUiLanguage();
  } catch (error) {
    if (reloadForStaleAssets()) {
      return;
    }

    reportError(error, 'Language startup');
    const { somethingWrong, tryAgain } = getUiStartupError();
    appRoot.render(
      <main className="page">
        <Note tone="err" role="alert">
          <h1>{somethingWrong}</h1>
          <Button onClick={() => window.location.reload()}>{tryAgain}</Button>
        </Note>
      </main>
    );

    return;
  }

  appRoot.render(
    <StrictMode>
      <ErrorBoundary onRetry={() => window.location.reload()}>
        <App initialDocId={docId} />
      </ErrorBoundary>
    </StrictMode>
  );
};

void start();
