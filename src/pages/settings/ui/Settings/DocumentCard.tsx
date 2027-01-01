import { FileText } from 'lucide-react';
import type { FC } from 'react';

import { app, useTranslation } from '@/shared/i18n';
import { useCopyFeedback } from '@/shared/lib/useCopyFeedback';
import { Button } from '@/shared/ui/controls';

import { settingsText } from '../../i18n/settings';
import styles from './Settings.module.css';

export type DocumentInfo = {
  title: string;
  url: string;
  studentLink: string;
  onChange: () => void;
};

type DocumentCardProps = {
  lessonDocument: DocumentInfo;
};

const DocumentCard: FC<DocumentCardProps> = ({ lessonDocument }) => {
  const { t } = useTranslation(settingsText);
  const sectionNames = useTranslation(app);
  const { isCopied, copy } = useCopyFeedback();

  const copyLink = async () => {
    if (!(await copy(lessonDocument.studentLink))) {
      window.prompt(sectionNames.t('copyPrompt'), lessonDocument.studentLink);
    }
  };

  return (
    <section className={styles.card}>
      <h2>{t('document')}</h2>
      <p className="hint">{t('documentHint')}</p>
      <p className={styles.document}>
        <FileText size={16} aria-hidden="true" /> <b>{lessonDocument.title}</b>
      </p>
      <div className="row-actions">
        <a className="btn" href={lessonDocument.url} target="_blank" rel="noopener noreferrer">
          {sectionNames.t('openDocument')}
        </a>
        <Button onClick={() => void copyLink()}>
          {isCopied ? sectionNames.t('linkCopied') : sectionNames.t('copyLink')}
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
