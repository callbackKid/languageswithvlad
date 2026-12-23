import { type FC, useState } from 'react';

import { findHomework } from '@/entities/homework';
import { type Lesson } from '@/entities/lesson';
import { getProgress } from '@/entities/word';
import { api, ApiError } from '@/shared/api';
import { common, homework as homeworkText, useTranslation } from '@/shared/i18n';
import { load, save } from '@/shared/lib/storage';
import { Button, Textarea } from '@/shared/ui/controls';

import { buildReport } from '../model/report';
import styles from './SendToTeacher.module.css';

type Step = 'idle' | 'review' | 'saving' | 'done';

type SendToTeacherProps = {
  lessons: Lesson[];
  docId: string;
  canWrite: boolean;
};

/** "Send to the teacher": a short report on everything since the newest lesson, checked by the
    student, then added to the document under that lesson for the teacher to read. */
const SendToTeacher: FC<SendToTeacherProps> = ({ lessons, docId, canWrite }) => {
  const { t, locale } = useTranslation(homeworkText);
  const commonText = useTranslation(common);
  const lesson = lessons[lessons.length - 1];
  const sentKey = lesson ? `report-sent:${docId}:${lesson.key}` : '';
  const [step, setStep] = useState<Step>('idle');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [sentAt, setSentAt] = useState(() => {
    const stored = sentKey && load(sentKey);
    return typeof stored === 'number' && Number.isFinite(new Date(stored).getTime())
      ? stored
      : null;
  });
  if (!lesson) {
    return null;
  }

  const prepare = () => {
    setText(
      buildReport({ lesson, homework: findHomework(lessons), docId, progress: getProgress() })
    );
    setError('');
    setStep('review');
  };
  const add = async () => {
    setStep('saving');
    setError('');
    try {
      await api.append(docId, text, lesson.key);
      const now = Date.now();
      save(sentKey, now);
      setSentAt(now);
      setStep('done');
      // the app syncs, and the teacher's document has the report under the lesson
      window.dispatchEvent(new Event('cahier:doc-changed'));
    } catch (failure) {
      setStep('review');
      setError(failure instanceof ApiError ? failure.message : commonText.t('addFailed'));
    }
  };
  const sentDate = sentAt
    ? new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit',
      }).format(sentAt)
    : null;

  return (
    <section className={styles['send-to-teacher']}>
      <h3>{t('sendTitle')}</h3>
      {!canWrite ? (
        <p className="hint">{commonText.t('docWriterMissing')}</p>
      ) : (
        <>
          <p className="hint">{t('sendHint', { n: lesson.n })}</p>
          {(step === 'idle' || step === 'done') && (
            <div className="row-actions">
              <Button onClick={prepare}>{t('prepareReport')}</Button>
              {sentDate && <span className="hint">{t('lastSent', { date: sentDate })}</span>}
            </div>
          )}
          {(step === 'review' || step === 'saving') && (
            <>
              <Textarea
                className={`notes ${styles['report-text']}`}
                value={text}
                aria-label={t('reportLabel')}
                onChange={(event) => setText(event.target.value)}
              />
              <div className="row-actions">
                <Button
                  variant="primary"
                  disabled={step === 'saving' || !text.trim()}
                  onClick={() => void add()}
                >
                  {step === 'saving' ? commonText.t('adding') : t('addReport')}
                </Button>
                <Button
                  variant="ghost"
                  disabled={step === 'saving'}
                  onClick={() => setStep('idle')}
                >
                  {commonText.t('cancel')}
                </Button>
              </div>
            </>
          )}
          {step === 'done' && (
            <p className="hint" role="status">
              {t('reportAdded', { n: lesson.n })}
            </p>
          )}
          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}
        </>
      )}
    </section>
  );
};

export default SendToTeacher;
