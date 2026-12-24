import { type FC, useId, useOptimistic, useState, useTransition } from 'react';

import {
  UI_LANGUAGES,
  app,
  common,
  isUiLanguage,
  setUiLanguage,
  useTranslation,
} from '@/shared/i18n';

import { Select } from './controls';
import styles from './LanguagePicker.module.css';

type LanguagePickerProps = {
  id?: string;
  className?: string | undefined;
  errorClassName?: string | undefined;
  showTooltip?: boolean;
};

// The same picker is used before connecting a document and in Settings.
const LanguagePicker: FC<LanguagePickerProps> = ({
  id,
  className = styles['language-picker'],
  errorClassName,
  showTooltip = true,
}) => {
  const { t, language } = useTranslation(app);
  const commonText = useTranslation(common);
  const errorId = useId();
  const [optimisticLanguage, setOptimisticLanguage] = useOptimistic(language);
  const [isPending, startTransition] = useTransition();
  const [hasError, setHasError] = useState(false);

  const choose = (value: string) => {
    if (!isUiLanguage(value)) {
      return;
    }

    setHasError(false);
    startTransition(async () => {
      setOptimisticLanguage(value);

      try {
        const ok = await setUiLanguage(value);
        setHasError(!ok);
      } catch {
        setHasError(true);
      }
    });
  };

  return (
    <>
      <Select
        id={id}
        className={className}
        value={optimisticLanguage}
        disabled={isPending}
        aria-label={t('interfaceLanguage')}
        aria-describedby={hasError ? errorId : undefined}
        data-tooltip={showTooltip ? t('interfaceLanguage') : undefined}
        onChange={(event) => choose(event.target.value)}
      >
        {UI_LANGUAGES.map((option) => (
          <option key={option.id} value={option.id}>
            {option.flag} {option.name}
          </option>
        ))}
      </Select>
      {isPending && <span className="spinner" aria-hidden="true" />}
      {hasError && (
        <small className={`field-error ${errorClassName ?? ''}`.trim()} id={errorId} role="alert">
          {commonText.t('somethingWrong')}
        </small>
      )}
    </>
  );
};

export default LanguagePicker;
