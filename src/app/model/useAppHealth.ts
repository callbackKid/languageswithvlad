import { useEffect, useState } from 'react';

import { type BoardServer, api } from '@/shared/api';
import { type Section, applyTeacherHealth } from '@/shared/config';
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

  useEffect(() => {
    if (needsCode || (section === 'level-test' && !docId)) {
      return;
    }
    let alive = true;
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
        setBoardServer(health.board ?? null);
        applyTeacherHealth(!!health.teacherCode, !!health.teacher);
        if (health.needsCode && !loadText('code')) {
          setNeedsCode(true);
        }
      })
      .catch(() => {
        // keep defaults
      });
    return () => {
      alive = false;
    };
  }, [needsCode, section, docId]);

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
