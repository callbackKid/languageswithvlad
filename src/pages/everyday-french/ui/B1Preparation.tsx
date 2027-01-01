import { ArrowLeft, BookOpen, Headphones, Mic, PenLine } from 'lucide-react';
import { type FC, useState } from 'react';

import { FLEA_MARKET_PATH } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';
import { Button, Note } from '@/shared/ui/controls';

import { b1PreparationText } from '../i18n/b1Preparation';
import { B1_EXAM } from '../model/b1Preparation';
import B1Comprehension from './B1Comprehension';
import styles from './B1Preparation.module.css';
import B1Speaking from './B1Speaking';
import B1Writing from './B1Writing';
import everydayStyles from './EverydayFrench.module.css';

const skills = [
  { id: 'listening', hint: 'listenHint', Icon: Headphones },
  { id: 'reading', hint: 'readHint', Icon: BookOpen },
  { id: 'writing', hint: 'writeHint', Icon: PenLine },
  { id: 'speaking', hint: 'speakHint', Icon: Mic },
] as const;

type Skill = (typeof skills)[number]['id'];
type ObjectiveSkill = 'listening' | 'reading';

const B1Preparation: FC = () => {
  const { t } = useTranslation(b1PreparationText);
  const [skill, setSkill] = useState<Skill | null>(null);
  const [scores, setScores] = useState<Record<ObjectiveSkill, number | null>>({
    listening: null,
    reading: null,
  });

  return (
    <div className={styles.page}>
      <header className={everydayStyles.intro}>
        <p className={everydayStyles.eyebrow}>B1 · Tout public</p>
        <h2 lang="fr">DELF B1 — Sujet blanc 01</h2>
        <p>{t('intro')}</p>
      </header>
      {skill === null ? (
        <>
          <Note>{t('rules')}</Note>
          <div className={styles['skill-grid']}>
            {skills.map(({ id, hint, Icon }, index) => {
              const objectiveScore = id === 'listening' || id === 'reading' ? scores[id] : null;

              return (
                <Button
                  key={id}
                  variant="unstyled"
                  className={styles['skill-card']}
                  onClick={() => setSkill(id)}
                >
                  <span className={styles['skill-icon']}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className={styles['skill-info']}>
                    <strong>
                      {index + 1}. {t(id)}
                    </strong>
                    <span>{t(hint)}</span>
                    {objectiveScore !== null && (
                      <span>
                        {t('score', { score: objectiveScore, total: B1_EXAM.maximumSectionScore })}
                      </span>
                    )}
                  </span>
                  <span className={styles.points}>/{B1_EXAM.maximumSectionScore}</span>
                </Button>
              );
            })}
          </div>
          <section className={styles.source}>
            <a
              href="https://www.france-education-international.fr/document/manuel-candidat-delf-b1"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('officialGuide')}
            </a>
            <a
              href="https://france-education-international.fr/document/kit-evolutions-dd"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('officialFormat')}
            </a>
            <a
              href="https://www.france-education-international.fr/en/document/delf-b1-tp-candidat-coll-exemple1"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('sample')}
            </a>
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
            <Button variant="ghost" onClick={() => setSkill(null)}>
              <ArrowLeft size={16} aria-hidden="true" /> {t('back')}
            </Button>
          </div>
          <div className={styles['section-heading']}>
            <h3>{t(skill)}</h3>
            <span className={styles.points}>/{B1_EXAM.maximumSectionScore}</span>
          </div>
          {(skill === 'listening' || skill === 'reading') && (
            <B1Comprehension
              key={skill}
              kind={skill}
              onScore={(score) => setScores((previous) => ({ ...previous, [skill]: score }))}
            />
          )}
          {skill === 'writing' && <B1Writing />}
          {skill === 'speaking' && <B1Speaking />}
        </>
      )}
    </div>
  );
};

export default B1Preparation;
