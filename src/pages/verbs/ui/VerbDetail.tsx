import { type FC, useEffect, useState } from 'react';

import { ConjugationTable, negate } from '@/entities/verb';
import { common, exercises, useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { Button, Segmented } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';

import { verbsText } from '../i18n/verbs';
import { type VerbLesson } from '../model/frenchVerbs';
import ChoosePhraseExercise from './ChoosePhraseExercise';
import FillGapsExercise from './FillGapsExercise';
import FillTextExercise from './FillTextExercise';
import MatchFormsExercise from './MatchFormsExercise';
import SpotErrorExercise from './SpotErrorExercise';
import styles from './Verbs.module.css';

type ExerciseMode = 'match' | 'spot-error' | 'choose' | 'fill-gaps' | 'fill-text';

type VerbDetailProps = {
  verb: VerbLesson;
};

const VerbDetail: FC<VerbDetailProps> = ({ verb }) => {
  const { t } = useTranslation(verbsText);
  const exerciseText = useTranslation(exercises);
  const commonText = useTranslation(common);
  const [isNegative, setIsNegative] = useState(false);
  const [exercise, setExercise] = useState<ExerciseMode | null>(null);

  useEffect(() => () => stopSpeaking(), [verb.slug]);

  const closeExercise = () => {
    stopSpeaking();
    setExercise(null);
  };

  if (exercise === 'match') {
    return (
      <MatchFormsExercise verbTitle={verb.title} pairs={verb.matchPairs} onClose={closeExercise} />
    );
  }

  if (exercise === 'spot-error') {
    return (
      <SpotErrorExercise verbTitle={verb.title} rounds={verb.spotError} onClose={closeExercise} />
    );
  }

  if (exercise === 'choose') {
    return (
      <ChoosePhraseExercise
        verbTitle={verb.title}
        items={verb.chooseInPhrase}
        onClose={closeExercise}
      />
    );
  }

  if (exercise === 'fill-gaps') {
    return (
      <FillGapsExercise verbTitle={verb.title} items={verb.fillGaps} onClose={closeExercise} />
    );
  }

  if (exercise === 'fill-text') {
    return <FillTextExercise verbTitle={verb.title} data={verb.fillText} onClose={closeExercise} />;
  }

  const rows = isNegative ? verb.present.map((row) => negate(row, 'présent')) : verb.present;

  return (
    <article aria-labelledby="verb-guide-title">
      <header className={styles.intro} lang="fr">
        <p className={styles.eyebrow}>{verb.eyebrow}</p>
        <div className={styles['intro-title']}>
          <h2 id="verb-guide-title">{verb.title}</h2>
          <Speak text={verb.modelInfinitive} language="fr" />
        </div>
        <p>{verb.summary}</p>
      </header>

      {verb.groupRules && (
        <section aria-labelledby="verb-group-rules" lang="fr">
          <h3 id="verb-group-rules">{verb.groupRules.title}</h3>
          <div className={styles.box}>
            <ul className={styles.notes}>
              {verb.groupRules.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className={styles['common-verbs']}>
              {verb.groupRules.commonVerbs.map((item) => (
                <span className={styles['common-verb']} key={item}>
                  <span>{item}</span>
                  <Speak text={item} language="fr" />
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="verb-conjugation">
        <div className={styles.controls}>
          <h3 id="verb-conjugation" className={styles['section-heading']}>
            {verb.groupRules
              ? `${t('presentHeading')} — ${verb.modelInfinitive}`
              : t('presentHeading')}
          </h3>
          <Segmented label={exerciseText.t('sentenceType')}>
            <Button
              variant="unstyled"
              aria-pressed={!isNegative}
              onClick={() => setIsNegative(false)}
            >
              {exerciseText.t('affirmative')}
            </Button>
            <Button
              variant="unstyled"
              aria-pressed={isNegative}
              onClick={() => setIsNegative(true)}
            >
              {commonText.t('negative')}
            </Button>
          </Segmented>
        </div>
        <ConjugationTable rows={rows} language="fr" />
      </section>

      <section aria-labelledby="verb-exercises">
        <h3 id="verb-exercises">{t('exercisesHeading')}</h3>
        <div className={styles['exercise-grid']}>
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('match')}
          >
            <strong>{t('matchTitle')}</strong>
            <span>{t('matchHint')}</span>
          </Button>
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('spot-error')}
          >
            <strong>{t('spotErrorTitle')}</strong>
            <span>{t('spotErrorHint')}</span>
          </Button>
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('choose')}
          >
            <strong>{t('chooseTitle')}</strong>
            <span>{t('chooseHint')}</span>
          </Button>
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('fill-gaps')}
          >
            <strong>{t('fillGapsTitle')}</strong>
            <span>{t('fillGapsHint')}</span>
          </Button>
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('fill-text')}
          >
            <strong>{t('fillTextTitle')}</strong>
            <span>{t('fillTextHint')}</span>
          </Button>
        </div>
      </section>

      <section aria-labelledby="verb-notes">
        <h3 id="verb-notes">{t('notesHeading')}</h3>
        <div className={styles.box} lang="fr">
          <ul className={styles.notes}>
            {verb.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
};

export default VerbDetail;
