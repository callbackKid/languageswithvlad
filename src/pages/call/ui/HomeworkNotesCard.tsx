import { type FC, useState } from 'react';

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

type HomeworkNotesCardProps = {
  docId: string;
  target: DocTarget;
  lessons: Lesson[];
};

const HomeworkNotesCard: FC<HomeworkNotesCardProps> = ({ docId, target, lessons }) => {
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
        defaultLesson={newest?.key ?? ''}
      />
    </CallCard>
  );
};

export default HomeworkNotesCard;
