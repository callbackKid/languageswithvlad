import { type FC, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { Button, Textarea } from '@/shared/ui/controls';

import { b1PreparationText } from '../i18n/b1Preparation';
import {
  B1_EXAM,
  oralInterview,
  oralMonologues,
  oralRoleplays,
  oralRubric,
} from '../model/b1Preparation';
import styles from './B1Preparation.module.css';
import B1Timer from './B1Timer';

const B1Speaking: FC = () => {
  const { t } = useTranslation(b1PreparationText);
  const [roleplayIndex, setRoleplayIndex] = useState(0);
  const [monologueIndex, setMonologueIndex] = useState(0);
  const [notes, setNotes] = useState('');

  const roleplay = oralRoleplays[roleplayIndex];
  const monologue = oralMonologues[monologueIndex];

  return (
    <div className={styles.exercise}>
      <section className={styles.source}>
        <h3 lang="fr">Préparation de la troisième partie — 10 min</h3>
        <p lang="fr">
          Choisissez dès maintenant le document du monologue ci-dessous et préparez uniquement cette
          troisième partie. Les deux premières parties se font sans préparation.
        </p>
        <B1Timer minutes={B1_EXAM.preparationMinutes} />
        <label htmlFor="b1-oral-notes">{t('draft')}</label>
        <Textarea
          id="b1-oral-notes"
          rows={4}
          lang="fr"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />
      </section>
      <B1Timer minutes={B1_EXAM.speakingMinutes} />
      <section className={styles.source} lang="fr">
        <h3>1. Entretien dirigé — 2 à 3 min</h3>
        <p>
          Répondez spontanément aux questions de l’examinateur. Développez vos réponses et échangez
          avec lui.
        </p>
        <ol>
          {oralInterview.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ol>
      </section>
      <section className={styles.source}>
        <h3 lang="fr">2. Exercice en interaction — 3 à 4 min</h3>
        <p>{t('chooseTopic')}</p>
        <div className={styles['exercise-tabs']} role="group" aria-label={t('chooseTopic')}>
          {oralRoleplays.map((topic, index) => (
            <Button
              lang="fr"
              key={topic.title}
              variant={roleplayIndex === index ? 'primary' : 'ghost'}
              aria-pressed={roleplayIndex === index}
              onClick={() => setRoleplayIndex(index)}
            >
              {topic.title}
            </Button>
          ))}
        </div>
        {roleplay && (
          <>
            <p lang="fr">{roleplay.scenario}</p>
            <p>
              <strong>{t('teacherRole')}</strong> — <span lang="fr">{roleplay.examinerRole}</span>
            </p>
            <details>
              <summary>{t('followUps')}</summary>
              <ul lang="fr">
                {roleplay.examinerPrompts.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ul>
            </details>
          </>
        )}
      </section>
      <section className={styles.source}>
        <h3 lang="fr">3. Monologue suivi et échange — 5 à 7 min</h3>
        <p>{t('chooseTopic')}</p>
        <div className={styles['exercise-tabs']} role="group" aria-label={t('chooseTopic')}>
          {oralMonologues.map((topic, index) => (
            <Button
              key={topic.title}
              lang="fr"
              variant={monologueIndex === index ? 'primary' : 'ghost'}
              aria-pressed={monologueIndex === index}
              onClick={() => {
                setMonologueIndex(index);
                setNotes('');
              }}
            >
              {topic.title}
            </Button>
          ))}
        </div>
        {monologue && (
          <>
            <article className={styles.document} lang="fr">
              <h4>{monologue.title}</h4>
              <p>{monologue.document}</p>
            </article>
            <p lang="fr">{monologue.prompt}</p>
            <details>
              <summary>{t('followUps')}</summary>
              <ul lang="fr">
                {monologue.followUps.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ul>
            </details>
          </>
        )}
      </section>
      <section className={styles.source}>
        <h3>
          {t('rubric')} — /{B1_EXAM.maximumSectionScore}
        </h3>
        <ul lang="fr">
          {oralRubric.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{t('manualAssessment')}</p>
      </section>
    </div>
  );
};

export default B1Speaking;
