import type { FC } from 'react';

import { common, paper, useTranslation } from '@/shared/i18n';
import { Button, Note, Textarea } from '@/shared/ui/controls';

import styles from './HandwrittenNotes.module.css';

type TranscriptDraftEditorProps = {
  source: 'handwritten' | 'textbook';
  draft: string;
  onDraftChange: (next: string) => void;
  onSave: () => void;
  onCancel: () => void;
};

const TranscriptDraftEditor: FC<TranscriptDraftEditorProps> = ({
  source,
  draft,
  onDraftChange,
  onSave,
  onCancel,
}) => {
  const { t } = useTranslation(paper);
  const commonText = useTranslation(common);

  return (
    <section className="panel solo">
      <div className="body">
        <Note tone="info">
          <p>{t('parseMistakesNote')}</p>
        </Note>
        <p className="hint">{source === 'textbook' ? t('checkTextbook') : t('checkHandwriting')}</p>
        <Textarea
          className={styles.transcript}
          lang="fr"
          value={draft}
          onChange={(event) => onDraftChange(event.target.value)}
          spellCheck={false}
        />
        <div className="row-actions">
          <Button variant="primary" onClick={onSave}>
            {t('prepareLesson')}
          </Button>
          <Button variant="ghost" onClick={onCancel}>
            {commonText.t('cancel')}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TranscriptDraftEditor;
