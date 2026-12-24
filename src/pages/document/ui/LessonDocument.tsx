import { type FC, type ReactNode } from 'react';

import { app, useTranslation } from '@/shared/i18n';
import PageHead from '@/shared/ui/PageHead';

import styles from './LessonDocument.module.css';

type LessonDocumentProps = {
  url: string;
  isNotion: boolean;
};

/** The lesson document itself: a Google Doc opens for editing right here; a Notion page can't be
    shown inside another site, so it gets a link instead. */
const LessonDocument: FC<LessonDocumentProps> = ({ url, isNotion }) => {
  const { t, rich } = useTranslation(app);

  const link = (chunk: ReactNode) => (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {chunk}
    </a>
  );

  if (isNotion) {
    return (
      <main className="page">
        <PageHead title={t('section.document')} />
        <p className="empty">{rich('notionDocument', { link })}</p>
      </main>
    );
  }

  return (
    <main className={styles['doc-editor']}>
      <PageHead title={t('section.document')}>{rich('editorHint', { link })}</PageHead>
      <iframe title="Google Doc" src={url} allow="clipboard-read; clipboard-write" />
    </main>
  );
};

export default LessonDocument;
