import { useState } from 'react';

import { type Lesson, languageOfLesson } from '@/entities/lesson';
import { type DocTarget, AddToDoc } from '@/features/add-to-doc';
import { homeworkLabel } from '@/features/make-homework';
import { call, useTranslation } from '@/shared/i18n';
import { dayKey } from '@/shared/lib/dates';
import { loadText, save } from '@/shared/lib/storage';
import { hash } from '@/shared/lib/util';
import CallCard from '@/shared/ui/CallCard';
import { Textarea } from '@/shared/ui/controls';

import styles from './HomeworkNotesCard.module.css';

/** The homework the teacher sets during the lesson, one task per line, saved on this device for
    the day. It goes into the document as a homework block ("Devoirs:" and a "- " line per task)
    under the lesson picked, the newest at first, so the student finds it on Home as a checklist. */
const HomeworkNotesCard = ({
  docId,
  target,
  lessons,
}: {
  docId: string;
  target: DocTarget;
  lessons: Lesson[];
}) => {
  const { t } = useTranslation(call);
  const storageKey = `call-homework:${docId}:${dayKey(new Date())}`;
  const [text, setText] = useState(() => loadText(storageKey) ?? '');
  const newest = lessons[lessons.length - 1] ?? null;
  const tasks = text
    .split('\n')
    .map((line) => line.replace(/^\s*(?:[-•*]|\d{1,2}[.)])\s*/, '').trim())
    .filter(Boolean);
  const label = homeworkLabel(newest ? languageOfLesson(newest) : 'fr');
  const change = (value: string) => {
    setText(value);
    save(storageKey, value);
  };
  return (
    <CallCard id="homework" title={t('homeworkTitle')} className={styles['call-homework']}>
      <p className="hint">{t('homeworkHint')}</p>
      <Textarea
        className="notes"
        value={text}
        placeholder={t('homeworkPlaceholder')}
        aria-label={t('homeworkTitle')}
        onChange={(event) => change(event.target.value)}
      />
      {/* a new key when the tasks change or a newer lesson arrives: the button and the picker start over */}
      <AddToDoc
        key={hash(text) + (newest?.key ?? '')}
        target={target}
        lines={tasks.length ? [`${label}:`, ...tasks.map((task) => `- ${task}`)] : []}
        lessons={lessons}
        defaultLesson={newest?.key}
      />
    </CallCard>
  );
};

export default HomeworkNotesCard;
