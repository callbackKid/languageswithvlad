import { type FC, useState } from 'react';

import { app, useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';

import { settingsText } from '../../i18n/settings';
import styles from './Settings.module.css';

export type DocumentInfo = {
  title: string;
  url: string;
  studentLink: string;
  onChange: () => void;
};

const COPIED_SHOWN_TIME = 2500;

type DocumentCardProps = {
  lessonDocument: DocumentInfo;
};

const DocumentCard: FC<DocumentCardProps> = ({ lessonDocument }) => {
  const { t } = useTranslation(settingsText);
  const sectionNames = useTranslation(app);
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(lessonDocument.studentLink);
      setCopied(true);
      window.setTimeout(() => setCopied(false), COPIED_SHOWN_TIME);
    } catch {
      window.prompt(sectionNames.t('copyPrompt'), lessonDocument.studentLink);
    }
  };

  return (
    <section className={styles.card}>
      <h2>{t('document')}</h2>
      <p className="hint">{t('documentHint')}</p>
      <p className={styles.document}>
        <span aria-hidden="true">📄</span> <b>{lessonDocument.title}</b>
      </p>
      <div className="row-actions">
        <a className="btn" href={lessonDocument.url} target="_blank" rel="noopener noreferrer">
          {sectionNames.t('openDocument')}
        </a>
        <Button onClick={() => void copyLink()}>
          {copied ? sectionNames.t('linkCopied') : sectionNames.t('copyLink')}
        </Button>
        <Button variant="ghost" onClick={lessonDocument.onChange}>
          {sectionNames.t('changeDocument')}
        </Button>
      </div>
      <small className="hint">{t('studentLinkHint')}</small>
    </section>
  );
};

export default DocumentCard;
