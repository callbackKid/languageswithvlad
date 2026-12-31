import { type FC, useState } from 'react';

import { findHomework } from '@/entities/homework';
import { type Lesson } from '@/entities/lesson';
import { getProgress } from '@/entities/word';
import { common, homework as homeworkText, useTranslation } from '@/shared/i18n';
import { useCopyFeedback } from '@/shared/lib/useCopyFeedback';
import { Button, Textarea } from '@/shared/ui/controls';

import { buildReport } from '../model/report';
import styles from './SendToTeacher.module.css';

type Step = 'idle' | 'review';

type SendToTeacherProps = {
  lessons: Lesson[];
  docId: string;
};

/** "Send to the teacher": a short report on everything since the newest lesson, checked and
    copied by the student to share with the teacher. */
const SendToTeacher: FC<SendToTeacherProps> = ({ lessons, docId }) => {
  const { t } = useTranslation(homeworkText);
  const commonText = useTranslation(common);
  const { isCopied, copy } = useCopyFeedback();

  const lesson = lessons[lessons.length - 1];

  const [step, setStep] = useState<Step>('idle');
  const [text, setText] = useState('');

  if (!lesson) {
    return null;
  }

  const prepare = () => {
    setText(
      buildReport({ lesson, homework: findHomework(lessons), docId, progress: getProgress() })
    );
    setStep('review');
  };

  return (
    <section className={styles['send-to-teacher']}>
      <h3>{t('sendTitle')}</h3>
      <p className="hint">{t('sendHint', { n: lesson.n })}</p>
      {step === 'idle' && (
        <div className="row-actions">
          <Button onClick={prepare}>{t('prepareReport')}</Button>
        </div>
      )}
      {step === 'review' && (
        <>
          <Textarea
            className={`notes ${styles['report-text']}`}
            value={text}
            aria-label={t('reportLabel')}
            onChange={(event) => setText(event.target.value)}
          />
          <div className="row-actions">
            <Button variant="primary" disabled={!text.trim()} onClick={() => void copy(text)}>
              {commonText.t(isCopied ? 'copied' : 'copy')}
            </Button>
            <Button variant="ghost" onClick={() => setStep('idle')}>
              {commonText.t('close')}
            </Button>
          </div>
        </>
      )}
    </section>
  );
};

export default SendToTeacher;
