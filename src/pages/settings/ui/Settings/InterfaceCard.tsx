import { Moon, Sun } from 'lucide-react';
import { type FC, useState } from 'react';

import { THEMES, updateSettings, useSettings } from '@/shared/config';
import { UI_LANGUAGES, useTranslation } from '@/shared/i18n';
import { Button, Segmented, Select } from '@/shared/ui/controls';
import LanguagePicker from '@/shared/ui/LanguagePicker';

import { settingsText } from '../../i18n/settings';
import styles from './InterfaceCard.module.css';
import settingsStyles from './Settings.module.css';

const InterfaceCard: FC = () => {
  const { t } = useTranslation(settingsText);
  const settings = useSettings();
  const [openedTranslateTo] = useState(settings.translateTo);

  return (
    <section className={settingsStyles.card}>
      <h2>{t('interface')}</h2>
      <div className={styles.row}>
        <label className={styles.label} htmlFor="settings-ui-language">
          {t('interfaceLanguage')}
        </label>
        <LanguagePicker
          id="settings-ui-language"
          className={styles.select}
          errorClassName={styles['row-note']}
          showTooltip={false}
        />
      </div>
      <div className={styles.row}>
        <label className={styles.label} htmlFor="settings-translate-to">
          {t('translateTo')}
        </label>
        <Select
          id="settings-translate-to"
          className={styles.select}
          value={settings.translateTo}
          onChange={(event) => {
            const translateTo = UI_LANGUAGES.find((option) => option.id === event.target.value);

            if (!translateTo) {
              return;
            }

            updateSettings({ translateTo: translateTo.id });
          }}
        >
          {UI_LANGUAGES.map((option) => (
            <option key={option.id} value={option.id}>
              {option.flag} {option.name}
            </option>
          ))}
        </Select>
        <small className={`hint ${styles['row-note']}`}>{t('translateToHint')}</small>
      </div>
      {/* always on the page, so a screen reader reads the note when it appears */}
      <small className={`hint ${styles.status}`} role="status">
        {settings.translateTo !== openedTranslateTo && t('translateToChanged')}
      </small>
      <div className={styles.row}>
        <span className={styles.label}>{t('theme')}</span>
        <Segmented label={t('theme')}>
          {THEMES.map((theme) => (
            <Button
              variant="unstyled"
              key={theme}
              aria-pressed={settings.theme === theme}
              onClick={() => updateSettings({ theme })}
            >
              {theme === 'light' && <Sun size={14} aria-hidden="true" />}
              {theme === 'dark' && <Moon size={14} aria-hidden="true" />}
              {t(`theme.${theme}`)}
            </Button>
          ))}
        </Segmented>
      </div>
    </section>
  );
};

export default InterfaceCard;
