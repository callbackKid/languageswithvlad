import { type FC, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { loadText, trySave } from '@/shared/lib/storage';
import { Note, Textarea } from '@/shared/ui/controls';

import { b1PreparationText } from '../i18n/b1Preparation';
import { B1_EXAM, writingTask } from '../model/b1Preparation';
import styles from './B1Preparation.module.css';
import B1Timer from './B1Timer';

const DRAFT_KEY = 'french-b1:mock-writing-1';

const B1Writing: FC = () => {
  const { t } = useTranslation(b1PreparationText);
  const [draft, setDraft] = useState(() => loadText(DRAFT_KEY) ?? '');
  const [saved, setSaved] = useState(true);

  const count = draft
    .trim()
    .split(/\s+/u)
    .filter((word) => /\p{L}|\p{N}/u.test(word)).length;

  return (
    <div className={styles.exercise}>
      <B1Timer minutes={B1_EXAM.writingMinutes} />
      <article className={styles.source} lang="fr">
        <h3>{writingTask.title}</h3>
        <blockquote>{writingTask.source}</blockquote>
        <p>{writingTask.instruction}</p>
      </article>
      <label htmlFor="b1-draft">{t('draft')}</label>
      <Textarea
        id="b1-draft"
        lang="fr"
        rows={12}
        value={draft}
        maxLength={10000}
        onChange={(event) => {
          setDraft(event.target.value);
          setSaved(trySave(DRAFT_KEY, event.target.value));
        }}
      />
      <div
        role="status"
        className={count >= B1_EXAM.minimumWritingWords ? styles.correct : styles.muted}
      >
        <strong>{t('words', { count })}</strong> ·{' '}
        {t('minimumWords', { count: B1_EXAM.minimumWritingWords })}
      </div>
      {!saved && (
        <Note tone="warn" role="status">
          {t('saveFailed')}
        </Note>
      )}
      <details className={styles.source}>
        <summary>{t('outline')}</summary>
        <ol lang="fr">
          {writingTask.outline.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </details>
      <details className={styles.source}>
        <summary>{t('example')}</summary>
        <div lang="fr">
          {writingTask.example.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </details>
      <section className={styles.source}>
        <h3>
          {t('rubric')} — /{B1_EXAM.maximumSectionScore}
        </h3>
        <ul lang="fr">
          {writingTask.rubric.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{t('manualAssessment')}</p>
      </section>
    </div>
  );
};

export default B1Writing;
