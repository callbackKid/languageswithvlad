import { type FC, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { loadText, trySave } from '@/shared/lib/storage';
import { Note, Textarea } from '@/shared/ui/controls';

import { b1PreparationText } from '../i18n/b1Preparation';
import styles from './B1Preparation.module.css';

const DRAFT_KEY = 'french-b1:atelier-draft';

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
      <article className={styles.source} lang="fr">
        <h3>Demander une autre date</h3>
        <p>
          Vous vous êtes inscrit à un cours de cuisine, mais une réunion professionnelle vous
          empêche d’y participer. Écrivez un message à l’organisateur (100 à 150 mots).
          Présentez-vous, expliquez la situation, proposez deux solutions et remerciez votre
          interlocuteur.
        </p>
      </article>
      <label htmlFor="b1-draft">{t('draft')}</label>
      <Textarea
        id="b1-draft"
        lang="fr"
        rows={8}
        value={draft}
        maxLength={10000}
        onChange={(event) => {
          setDraft(event.target.value);
          setSaved(trySave(DRAFT_KEY, event.target.value));
        }}
      />
      <p role="status" className="hint">
        {t('words', { count })}
      </p>
      {!saved && (
        <Note tone="warn" role="status">
          {t('saveFailed')}
        </Note>
      )}
      <details className={styles.source}>
        <summary>{t('plan')}</summary>
        <ol lang="fr">
          <li>Bonjour, je me permets de vous écrire au sujet de…</li>
          <li>Malheureusement, je ne pourrai pas assister au cours parce que…</li>
          <li>Serait-il possible de… ? Sinon, je pourrais…</li>
          <li>Je vous remercie de votre compréhension. Bien cordialement.</li>
        </ol>
      </details>
      <section className={styles.source}>
        <h3>{t('selfCheck')}</h3>
        <ul lang="fr">
          <li>J’ai expliqué mon empêchement avec une raison précise.</li>
          <li>J’ai proposé deux solutions réalistes.</li>
          <li>J’ai organisé mon message et utilisé un registre poli.</li>
          <li>J’ai relu les accords, les temps et la ponctuation.</li>
        </ul>
      </section>
    </div>
  );
};

export default B1Writing;
