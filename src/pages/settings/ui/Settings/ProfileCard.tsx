import { Volume2 } from 'lucide-react';
import { type FC, useState } from 'react';

import { DAILY_GOALS, SPEECH_SPEEDS, updateSettings, useSettings } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { shrinkImage } from '@/shared/lib/image';
import { canSpeak, speak } from '@/shared/lib/speech';
import Avatar from '@/shared/ui/Avatar';
import { Button, FormField, Input, Segmented } from '@/shared/ui/controls';

import { settingsText } from '../../i18n/settings';
import PictureMenu from './PictureMenu';
import styles from './ProfileCard.module.css';
import settingsStyles from './Settings.module.css';

const MAX_NAME_LENGTH = 60;
const AVATAR_SIDE = 256;

const VOICE_SAMPLES = {
  fr: 'Bonjour, comment ça va ?',
  en: 'Hello, how are you today?',
  de: 'Hallo, wie geht es dir?',
  es: 'Hola, ¿qué tal?',
  pt: 'Olá, como estás?',
  it: 'Ciao, come stai?',
} as const;

const ProfileCard: FC = () => {
  const { t } = useTranslation(settingsText);
  const settings = useSettings();
  const [hasPictureError, setHasPictureError] = useState(false);

  const choosePicture = async (file: File) => {
    setHasPictureError(false);

    try {
      const { mediaType, data } = await shrinkImage(file, AVATAR_SIDE);
      updateSettings({ avatar: `data:${mediaType};base64,${data}` });
    } catch {
      setHasPictureError(true);
    }
  };

  return (
    <section className={settingsStyles.card}>
      <h2>{t('profile')}</h2>
      <div className={styles.profile}>
        <PictureMenu
          hasPicture={!!settings.avatar}
          onFile={(file) => void choosePicture(file)}
          onRemove={() => updateSettings({ avatar: '' })}
        >
          <Avatar size={96} />
        </PictureMenu>
        <div className={styles.fields}>
          {hasPictureError && (
            <p className="field-error" role="alert">
              {t('pictureFailed')}
            </p>
          )}
          <FormField label={t('name')}>
            <Input
              type="text"
              maxLength={MAX_NAME_LENGTH}
              value={settings.name}
              placeholder={t('namePlaceholder')}
              onChange={(event) => updateSettings({ name: event.target.value })}
            />
          </FormField>
          <small className="hint">{t('nameHint')}</small>
        </div>
      </div>
      <div className={styles.section}>
        <span className={styles.label}>{t('dailyGoal')}</span>
        <Segmented label={t('dailyGoal')} className={styles['goal-choice']}>
          {DAILY_GOALS.map((goal) => (
            <Button
              variant="unstyled"
              key={goal}
              aria-pressed={settings.dailyGoal === goal}
              onClick={() => updateSettings({ dailyGoal: goal })}
            >
              {t('goalValue', { count: goal })}
            </Button>
          ))}
        </Segmented>
      </div>
      {canSpeak && (
        <div className={styles.section}>
          <span className={styles.label}>{t('speechSpeed')}</span>
          <div className={styles['speech-controls']}>
            <Segmented label={t('speechSpeed')}>
              {SPEECH_SPEEDS.map((speed) => (
                <Button
                  variant="unstyled"
                  key={speed}
                  aria-pressed={settings.speechSpeed === speed}
                  onClick={() => updateSettings({ speechSpeed: speed })}
                >
                  {t(`speed.${speed}`)}
                </Button>
              ))}
            </Segmented>
            <Button
              variant="ghost"
              className={styles['try-button']}
              onClick={() => {
                const language = settings.studying[0] ?? 'fr';
                speak(VOICE_SAMPLES[language], language);
              }}
            >
              <Volume2 size={15} aria-hidden="true" />
              {t('tryIt')}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProfileCard;
