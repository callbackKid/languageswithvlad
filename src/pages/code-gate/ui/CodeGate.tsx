import { type FC, useState } from 'react';

import { app, useTranslation } from '@/shared/i18n';
import styles from '@/shared/ui/ConnectForm.module.css';
import { Button, Input } from '@/shared/ui/controls';
import LanguagePicker from '@/shared/ui/LanguagePicker';

type CodeGateProps = {
  onDone: (code: string) => void;
  onClear: () => void;
};

const CodeGate: FC<CodeGateProps> = ({ onDone, onClear }) => {
  const { t } = useTranslation(app);
  const [code, setCode] = useState('');

  return (
    <main className={styles.connect}>
      <div className={styles['connect-language']}>
        <LanguagePicker />
      </div>
      <h1>{t('codeTitle')}</h1>
      <p>{t('codeIntro')}</p>
      <form
        className={styles.field}
        onSubmit={(event) => {
          event.preventDefault();

          if (code.trim()) {
            onClear();
            onDone(code.trim());
          }
        }}
      >
        <Input
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder={t('codeTitle')}
          aria-label={t('codeTitle')}
          autoComplete="off"
          autoFocus
        />
        <Button variant="primary" className="big" type="submit" disabled={!code.trim()}>
          {t('codeContinue')}
        </Button>
      </form>
    </main>
  );
};

export default CodeGate;
