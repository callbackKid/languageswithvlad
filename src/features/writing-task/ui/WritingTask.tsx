import { type FC, type ReactNode, useEffect, useRef, useState, useTransition } from 'react';

import {
  type Writing,
  type WritingCheck,
  normalizeWriting,
  normalizeWritingCheck,
} from '@/entities/homework';
import { api, ApiError } from '@/shared/api';
import { type Language, getSettings } from '@/shared/config';
import {
  common,
  getUiLanguage,
  homework as homeworkText,
  translator,
  useTranslation,
} from '@/shared/i18n';
import { loadChecked, trySave } from '@/shared/lib/storage';
import { Button, Textarea } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import WaitingFact from '@/shared/ui/WaitingFact';

import styles from './WritingTask.module.css';

const markFixes = (corrected: string, check: WritingCheck): ReactNode[] => {
  const parts: ReactNode[] = [];
  let position = 0;
  check.mistakes.forEach((mistake, index) => {
    const at = mistake.right ? corrected.indexOf(mistake.right, position) : -1;

    if (at < 0) {
      return;
    }

    parts.push(corrected.slice(position, at), <mark key={index}>{mistake.right}</mark>);
    position = at + mistake.right.length;
  });
  parts.push(corrected.slice(position));

  return parts;
};

type WritingResultProps = {
  check: WritingCheck;
  language: Language;
};

export const WritingResult: FC<WritingResultProps> = ({ check, language }) => {
  const { t } = useTranslation(homeworkText);

  return (
    <div className={styles['writing-result']}>
      <h3>{t('corrected')}</h3>
      <p className={styles['writing-corrected']} lang={language}>
        {markFixes(check.corrected, check)}
      </p>
      {check.mistakes.length ? (
        <>
          <h3>{t('mistakesTitle', { count: check.mistakes.length })}</h3>
          <ul className={styles['writing-mistakes']}>
            {check.mistakes.map((mistake, index) => (
              <li key={index}>
                <span lang={language}>
                  {mistake.wrong && <del>{mistake.wrong}</del>}
                  {mistake.wrong && mistake.right && ' → '}
                  {mistake.right && <ins>{mistake.right}</ins>}
                </span>
                {mistake.why && <span className={styles.why}>{mistake.why}</span>}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="feedback ok" role="status">
          {t('noMistakes')}
        </p>
      )}
      {check.comment && <p className={styles['writing-comment']}>{check.comment}</p>}
    </div>
  );
};

type WritingTaskProps = {
  task: string;
  language: Language;
  storageKey: string;
  hasClaude: boolean;
  onClose: () => void;
  onChecked?: () => void;
};

/** A written homework task ("5 phrases au passé composé", "traduire : …"): the student writes,
    Claude corrects. The draft and the check are kept on this device under storageKey. */
const WritingTask: FC<WritingTaskProps> = ({
  task,
  language,
  storageKey,
  hasClaude,
  onClose,
  onChecked,
}) => {
  const { t } = useTranslation(homeworkText);
  const commonText = useTranslation(common);
  const [writing, setWriting] = useState<Writing>(
    () => loadChecked(storageKey, normalizeWriting) ?? { task, text: '' }
  );
  const [isChecking, startChecking] = useTransition();
  const [error, setError] = useState('');
  const [saveFailed, setSaveFailed] = useState(false);
  const latestWriting = useRef(writing);
  const requestVersion = useRef(0);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
    };
  }, []);

  const keep = (next: Writing) => {
    latestWriting.current = next;
    setWriting(next);
    setSaveFailed(!trySave(storageKey, next));
  };

  const check = () => {
    const text = latestWriting.current.text.trim();

    if (!text) {
      return;
    }

    const version = requestVersion.current + 1;
    requestVersion.current = version;
    setError('');
    startChecking(async () => {
      try {
        const result = normalizeWritingCheck(
          await api.checkWriting({
            task,
            text,
            level: getSettings().levels[language],
            explainIn: getUiLanguage(),
          })
        );

        if (!result) {
          throw new Error('empty');
        }

        if (version !== requestVersion.current) {
          return;
        }

        // match against the latest draft: the student may have edited while Claude was checking
        const current = latestWriting.current;
        const updated = { ...current, check: result, checkedText: text, checkedAt: Date.now() };
        const saved = trySave(storageKey, updated);
        latestWriting.current = updated;

        if (mounted.current) {
          setWriting(updated);
          setSaveFailed(!saved);
        }

        if (current.text.trim() === text) {
          onChecked?.();
        }
      } catch (failure) {
        if (mounted.current && version === requestVersion.current) {
          // read at the moment of failure, so a new interface language is used
          setError(
            failure instanceof ApiError
              ? failure.message
              : translator(homeworkText).t('checkFailed')
          );
        }
      }
    });
  };

  const edited = !!writing.check && writing.checkedText !== writing.text.trim();

  return (
    <div className="ex writing-task">
      <ExerciseHead title={task} onClose={onClose} closeLabel={t('backToHomework')} />
      <p className="hint">{t('writeHint')}</p>
      <Textarea
        className={`notes ${styles['writing-text']}`}
        lang={language}
        value={writing.text}
        aria-label={t('yourAnswer')}
        // the phone must not fix the mistakes Claude is about to check
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        onChange={(event) => keep({ ...writing, text: event.target.value })}
      />
      <div className="row-actions">
        <Button
          variant="primary"
          disabled={isChecking || !hasClaude || !writing.text.trim()}
          data-tooltip={hasClaude ? undefined : commonText.t('needsClaude')}
          onClick={check}
        >
          {writing.check ? t('checkAgain') : t('check')}
        </Button>
      </div>
      {isChecking && <WaitingFact language={language}>{t('checking')}</WaitingFact>}
      {saveFailed && (
        <p className="field-error" role="alert">
          {commonText.t('saveFailed')}
        </p>
      )}
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
      {writing.check && !isChecking && (
        <>
          {edited && <p className="hint">{t('editedSinceCheck')}</p>}
          <WritingResult check={writing.check} language={language} />
        </>
      )}
    </div>
  );
};

export default WritingTask;
