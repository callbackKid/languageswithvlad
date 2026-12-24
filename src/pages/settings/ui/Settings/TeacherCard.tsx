import { type FC, useActionState } from 'react';

import { api } from '@/shared/api';
import { forgetTeacherCode, saveTeacherCode, useTeacher } from '@/shared/config';
import { common, useTranslation } from '@/shared/i18n';
import { Button, FormField, Input, Note } from '@/shared/ui/controls';

import { settingsText } from '../../i18n/settings';
import styles from './Settings.module.css';

type TeacherError = 'wrong' | 'offline' | null;

const TeacherCard: FC = () => {
  const { t } = useTranslation(settingsText);
  const commonText = useTranslation(common);
  const { available, isTeacher } = useTeacher();

  const [error, submitAction, isPending] = useActionState<TeacherError, FormData>(
    async (_previous, formData) => {
      const value = formData.get('code');
      const entered = typeof value === 'string' ? value.trim() : '';

      if (!entered) {
        return null;
      }

      try {
        if (await api.checkTeacher(entered)) {
          saveTeacherCode(entered);

          return null;
        }

        return 'wrong';
      } catch {
        return 'offline';
      }
    },
    null
  );

  if (!available) {
    return null;
  }

  let errorMessage: string | null = null;

  if (error === 'wrong') {
    errorMessage = t('teacherWrong');
  } else if (error === 'offline') {
    errorMessage = commonText.t('offline');
  }

  return (
    <section className={styles.card}>
      <h2>{t('teacher')}</h2>
      <p className="hint">{t('teacherHint')}</p>
      {isTeacher ? (
        <div className={styles.row}>
          <span role="status">{t('teacherOn')}</span>
          <Button variant="ghost" onClick={forgetTeacherCode}>
            {t('teacherTurnOff')}
          </Button>
        </div>
      ) : (
        <form action={submitAction}>
          <FormField label={t('teacherCode')}>
            <Input type="password" name="code" required autoComplete="off" />
          </FormField>
          <div className="row-actions">
            <Button type="submit" variant="primary" disabled={isPending}>
              {t('teacherTurnOn')}
            </Button>
          </div>
        </form>
      )}
      {!isTeacher && errorMessage && (
        <Note tone="err" role="alert">
          <p>{errorMessage}</p>
        </Note>
      )}
    </section>
  );
};

export default TeacherCard;
