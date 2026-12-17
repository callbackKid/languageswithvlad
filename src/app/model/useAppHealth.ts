import { useEffect, useState } from 'react';

import { type BoardServer, api } from '@/shared/api';
import { type Section, applyTeacherHealth } from '@/shared/config';
import { setServerSpeech } from '@/shared/lib/speech';
import { loadText } from '@/shared/lib/storage';

export const useAppHealth = (section: Section, docId: string | null) => {
  const [needsCode, setNeedsCode] = useState(false);
  const [hasClaude, setHasClaude] = useState(true);
  const [docWriter, setDocWriter] = useState<string | null>(null);
  const [hasFeedback, setHasFeedback] = useState(false);
  const [zoomReady, setZoomReady] = useState(false);
  // the JaaS AppID when video calls on Jitsi run inside the app
  const [jitsiAppId, setJitsiAppId] = useState<string | null>(null);
  const [notionReady, setNotionReady] = useState(false);
  const [boardServer, setBoardServer] = useState<BoardServer | null>(null);

  useEffect(() => {
    const onCode = () => setNeedsCode(true);
    window.addEventListener('cahier:need-code', onCode);
    return () => window.removeEventListener('cahier:need-code', onCode);
  }, []);

  const skipHealth = needsCode || (section === 'level-test' && !docId);
  useEffect(() => {
    if (skipHealth) {
      return;
    }
    let alive = true;
    const load = () => {
      api
        .health()
        .then((health) => {
          if (!alive) {
            return;
          }
          setHasClaude(health.ai);
          setDocWriter(health.docWriter ?? null);
          setHasFeedback(!!health.feedback);
          setZoomReady(!!health.zoom);
          setJitsiAppId(health.jitsi ?? null);
          setNotionReady(!!health.notion);
          setServerSpeech(!!health.speech);
          setBoardServer(health.board ?? null);
          applyTeacherHealth(!!health.teacherCode, !!health.teacher);
          if (health.needsCode && !loadText('code')) {
            setNeedsCode(true);
          }
        })
        .catch(() => {
          if (alive) {
            // Retry once if the browser regains connectivity after a failed check.
            window.addEventListener('online', load, { once: true });
          }
        });
    };
    load();
    return () => {
      alive = false;
      window.removeEventListener('online', load);
    };
  }, [skipHealth, docId]);

  return {
    needsCode,
    setNeedsCode,
    hasClaude,
    docWriter,
    hasFeedback,
    zoomReady,
    jitsiAppId,
    notionReady,
    boardServer,
  };
};
