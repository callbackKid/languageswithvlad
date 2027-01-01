import { type FC, useState } from 'react';

import { FLEA_MARKET_PATH, useTranslationLanguage } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';
import { Button } from '@/shared/ui/controls';

import { b1PreparationText } from '../i18n/b1Preparation';
import { listeningRounds, speakingScenario } from '../model/b1Preparation';
import styles from './B1Preparation.module.css';
import B1Reading from './B1Reading';
import B1Writing from './B1Writing';
import ConversationExercise from './ConversationExercise';
import DialogueListeningExercise from './DialogueListeningExercise';
import everydayStyles from './EverydayFrench.module.css';

const skills = [
  { id: 'reading', hint: 'readHint' },
  { id: 'listening', hint: 'listenHint' },
  { id: 'speaking', hint: 'speakHint' },
  { id: 'writing', hint: 'writeHint' },
] as const;
type Skill = (typeof skills)[number]['id'];

const B1Preparation: FC = () => {
  const { t } = useTranslation(b1PreparationText);
  const translationLanguage = useTranslationLanguage()('fr');
  const [skill, setSkill] = useState<Skill | null>(null);
  const [guided, setGuided] = useState(false);

  const close = () => {
    setSkill(null);
    setGuided(false);
  };

  if (skill === 'listening') {
    return (
      <DialogueListeningExercise
        lessonTitle="Préparation B1"
        rounds={listeningRounds}
        language="fr"
        translationLanguage={translationLanguage}
        onClose={close}
      />
    );
  }

  if (skill === 'speaking' && guided) {
    return (
      <ConversationExercise
        lessonTitle="Préparation B1"
        scenario={speakingScenario}
        language="fr"
        translationLanguage={translationLanguage}
        onClose={() => setGuided(false)}
      />
    );
  }

  return (
    <div className={styles.page}>
      <header className={everydayStyles.intro}>
        <p className={everydayStyles.eyebrow}>B1</p>
        <h2 lang="fr">Préparation B1</h2>
        <p>{t('intro')}</p>
      </header>
      {skill === null ? (
        <>
          <div className={everydayStyles['exercise-grid']}>
            {skills.map(({ id, hint }) => (
              <Button
                key={id}
                variant="unstyled"
                className={everydayStyles['exercise-card']}
                onClick={() => setSkill(id)}
              >
                <strong>{t(id)}</strong>
                <span>{t(hint)}</span>
              </Button>
            ))}
          </div>
          <section className={styles.source}>
            <h3>{t('supplement')}</h3>
            <a
              lang="fr"
              href={hrefFor(FLEA_MARKET_PATH)}
              onClick={(event) => followLink(event, FLEA_MARKET_PATH)}
            >
              Aller au marché aux puces (B1–B2)
            </a>
          </section>
        </>
      ) : (
        <>
          <div className="row-actions">
            <Button variant="ghost" onClick={close}>
              {t('back')}
            </Button>
          </div>
          <h3>{t(skill)}</h3>
          {skill === 'reading' && <B1Reading />}
          {skill === 'writing' && <B1Writing />}
          {skill === 'speaking' && (
            <div className={styles.exercise}>
              <Button variant="primary" onClick={() => setGuided(true)}>
                {t('guided')}
              </Button>
              <article className={styles.source}>
                <h3>{t('extension')}</h3>
                <div lang="fr">
                  <p>
                    <strong>
                      Faut-il apprendre à réparer ses objets plutôt que de les remplacer ?
                    </strong>
                  </p>
                  <p>
                    Préparez votre réponse, puis parlez pendant deux à trois minutes. Présentez
                    votre opinion, donnez deux arguments et un exemple, réagissez à un argument
                    contraire et concluez.
                  </p>
                  <p>
                    Expressions utiles : à mon avis, d’une part, d’autre part, par exemple,
                    cependant, en conclusion.
                  </p>
                </div>
              </article>
              <section className={styles.source}>
                <h3>{t('selfCheck')}</h3>
                <ul lang="fr">
                  <li>J’ai exprimé mon opinion clairement.</li>
                  <li>J’ai donné des raisons et un exemple concret.</li>
                  <li>J’ai réagi à une objection et proposé une conclusion.</li>
                </ul>
              </section>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default B1Preparation;
