import { useEffect, useRef, useState } from 'react';

import {
  hasReadyVoice,
  speakAndWait,
  stopSpeaking,
  unlockSpeech,
  useVoiceAvailability,
} from '@/shared/lib/speech';

export const useDialogueAudio = (language: 'fr' | 'en') => {
  const hasVoice = useVoiceAvailability();

  const available = hasVoice(language);

  const playback = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const stop = () => {
    playback.current += 1;
    stopSpeaking();
    setPlaying(false);
  };

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        playback.current += 1;
        stopSpeaking();
        setPlaying(false);
      }
    };

    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      playback.current += 1;
      stopSpeaking();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const play = async (text: string, onComplete?: () => void) => {
    if (!hasReadyVoice(language)) {
      setFailed(true);

      return;
    }

    const token = ++playback.current;
    stopSpeaking();
    unlockSpeech();
    setFailed(false);
    setPlaying(true);

    try {
      const finished = await speakAndWait(text, language, true);

      if (token !== playback.current) {
        return;
      }

      setPlaying(false);
      setFailed(!finished);

      if (finished) {
        onComplete?.();
      }
    } catch {
      if (token === playback.current) {
        setPlaying(false);
        setFailed(true);
      }
    }
  };

  return { available, playing, failed, play, stop };
};
