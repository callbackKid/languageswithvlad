import { type FC, useEffect, useRef, useState } from 'react';

import { api, ApiError } from '@/shared/api';
import { call, getUiLanguage, translator, useTranslation } from '@/shared/i18n';
import { Button, Note, Spinner } from '@/shared/ui/controls';

import styles from './CallProviders.module.css';

// Jitsi as a Service: every call runs on 8x8's servers, under the app's AppID
const JAAS_DOMAIN = '8x8.vc';

// The parts of Jitsi's IFrame API the app uses; the library itself comes from 8x8 at join time.
type JitsiMeeting = {
  dispose: () => void;
  addListener: (event: string, listener: () => void) => void;
};
declare global {
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions -- browser global augmentation requires interface merging
  interface Window {
    JitsiMeetExternalAPI?: new (domain: string, options: Record<string, unknown>) => JitsiMeeting;
  }
}

// Loads the IFrame API for this AppID, once: only when someone joins a call.
const loadJitsi = (appId: string): Promise<void> => {
  if (window.JitsiMeetExternalAPI) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://${JAAS_DOMAIN}/${encodeURIComponent(appId)}/external_api.js`;
    script.async = true;
    script.onload = () => resolve();

    script.onerror = () => {
      script.remove();
      reject(new Error('jitsi_script'));
    };

    document.head.append(script);
  });
};

type JitsiCallProps = {
  appId: string;
  room: string;
  userName: string;
  onLeave: () => void;
};

const JitsiCall: FC<JitsiCallProps> = ({ appId, room, userName, onLeave }) => {
  const { t } = useTranslation(call);
  const root = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'joining' | 'in' | 'error'>('joining');
  const [error, setError] = useState('');
  // read when Jitsi says the call is over, so a new onLeave doesn't restart the call
  const leaveNow = useRef(onLeave);
  useEffect(() => {
    leaveNow.current = onLeave;
  });

  useEffect(() => {
    let cancelled = false;
    let meeting: JitsiMeeting | null = null;
    Promise.all([loadJitsi(appId), api.jitsiToken(room, userName)])
      .then(([, { token, roomName }]) => {
        const Meeting = window.JitsiMeetExternalAPI;

        if (cancelled || !Meeting || !root.current) {
          return;
        }

        meeting = new Meeting(JAAS_DOMAIN, {
          roomName,
          jwt: token,
          parentNode: root.current,
          width: '100%',
          height: '100%',
          // the language at the moment of joining; changing it later doesn't restart the call
          lang: getUiLanguage(),
          userInfo: { displayName: userName },
        });
        meeting.addListener('readyToClose', () => leaveNow.current());
        setState('in');
      })
      .catch((failure: unknown) => {
        if (cancelled) {
          return;
        }

        setState('error');
        setError(failure instanceof ApiError ? failure.message : translator(call).t('jitsiFailed'));
      });

    return () => {
      cancelled = true;
      meeting?.dispose();
    };
  }, [appId, room, userName]);

  return (
    <div className={styles['jitsi-call']}>
      {state === 'joining' && (
        <p className="hint" role="status">
          <Spinner /> {t('joining')}
        </p>
      )}
      {state === 'error' && (
        <Note tone="err" role="alert">
          <p>{error}</p>
        </Note>
      )}
      <div ref={root} className={styles['jitsi-root'] + (state === 'in' ? ` ${styles.in}` : '')} />
      <Button variant="ghost" onClick={onLeave}>
        {t('leave')}
      </Button>
    </div>
  );
};

export default JitsiCall;
