import { type FC, useState } from 'react';

import { call, useTranslation } from '@/shared/i18n';
import { dayKey } from '@/shared/lib/dates';
import { loadText, save } from '@/shared/lib/storage';
import CallCard from '@/shared/ui/CallCard';
import { Textarea } from '@/shared/ui/controls';

import styles from './HomeworkNotesCard.module.css';

type HomeworkNotesCardProps = {
  docId: string;
};

const HomeworkNotesCard: FC<HomeworkNotesCardProps> = ({ docId }) => {
  const { t } = useTranslation(call);

  const storageKey = `call-homework:${docId}:${dayKey(new Date())}`;

  const [text, setText] = useState(() => loadText(storageKey) ?? '');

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
    </CallCard>
  );
};

export default HomeworkNotesCard;
