import { useSyncExternalStore } from 'react';

import { type SpeechSpeed, getSettings } from '@/shared/config';
import { type UiLanguage } from '@/shared/i18n';

import { loadText } from './storage';

// the learned languages and the translation languages (Russian too), for the browser's voices
const LOCALES: Record<UiLanguage, string> = {
  fr: 'fr-FR',
  en: 'en-GB',
  de: 'de-DE',
  es: 'es-ES',
  pt: 'pt-PT',
  it: 'it-IT',
  ru: 'ru-RU',
};

const hasBrowserSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
const hasAudioElement = typeof window !== 'undefined' && typeof Audio !== 'undefined';

export const canSpeak = hasBrowserSpeech || hasAudioElement;

// Safari's Audio Session API (16.4 and later), not yet in TypeScript's DOM types.
declare global {
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions -- browser global augmentation requires interface merging
  interface Navigator {
    audioSession?: { type: string };
  }
}

/** On an iPhone the browser's voice counts as a ringer sound, so the silent switch mutes it while
    other apps still play: "playback" makes Safari treat the page as media, like those apps. It is
    set on the tap that asks for speech, as Safari wants. Other browsers don't have it. */
const playEvenWhenSilenced = () => {
  if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
    navigator.audioSession.type = 'playback';
  }
};

// Settings → speech speed. Far apart on purpose: the browsers' voices change speed less than the
// number says, and 0.9 against 0.65 was hard to tell apart.
const RATES: Record<SpeechSpeed, number> = { normal: 1, slow: 0.55 };

const voiceLanguage = (locale: string) => locale.toLowerCase().split(/[-_]/)[0];

const voiceFor = (language: UiLanguage): SpeechSynthesisVoice | undefined => {
  if (!hasBrowserSpeech) {
    return undefined;
  }

  const locale = LOCALES[language];
  const voices = window.speechSynthesis.getVoices();

  return (
    voices.find((candidate) => candidate.lang === locale) ||
    voices.find((candidate) => voiceLanguage(candidate.lang) === language)
  );
};

/** Why the browser couldn't read aloud, for the note that tells the student: it has no voices at
    all, none for the language, or the voice failed (error is the browser's code, or "silent" when
    the read never started). */
export type SpeechProblem =
  | { kind: 'noVoices' }
  | { kind: 'noVoice'; language: UiLanguage }
  | { kind: 'failed'; error: string };

let problem: SpeechProblem | null = null;
const problemListeners = new Set<() => void>();
// the problems the student closed: not shown again until the page is reloaded
const dismissed = new Set<string>();

const problemKey = (value: SpeechProblem) =>
  value.kind === 'noVoice' ? `noVoice:${value.language}` : value.kind;

const setProblem = (next: SpeechProblem | null) => {
  if (next && dismissed.has(problemKey(next))) {
    return;
  }

  // the same problem again (another tap on 🔊) keeps the note as it is
  if (JSON.stringify(next) === JSON.stringify(problem)) {
    return;
  }

  problem = next;
  problemListeners.forEach((listener) => listener());
};

// For useSyncExternalStore: the current problem, and a way to hear when it changes.
export const getSpeechProblem = () => problem;

export const subscribeSpeechProblem = (listener: () => void) => {
  problemListeners.add(listener);

  return () => {
    problemListeners.delete(listener);
  };
};

// The student closed the note: this problem stays quiet until the page is reloaded.
export const dismissSpeechProblem = () => {
  if (problem) {
    dismissed.add(problemKey(problem));
  }

  setProblem(null);
};

// Whether /api/speech (Google Cloud WaveNet) is configured on the server; updated by /api/health.
let serverSpeech = false;
const serverSpeechListeners = new Set<() => void>();

export const setServerSpeech = (enabled: boolean) => {
  if (serverSpeech === enabled) {
    return;
  }

  serverSpeech = enabled;

  if (enabled) {
    setProblem(null);
  }

  serverSpeechListeners.forEach((listener) => listener());
};

// Says so when the voices are known and none reads the language (Chrome fills the list late).
const checkVoice = (language: UiLanguage) => {
  if (hasBrowserSpeech && window.speechSynthesis.getVoices().length && !voiceFor(language)) {
    setProblem({ kind: 'noVoice', language });
  }
};

// Errors that only mean the read was stopped on purpose: by a new read, a page change or Stop.
const STOPPED_ERRORS = ['interrupted', 'canceled'];
// Errors the browser gives when it has no voice for the utterance's language.
const NO_VOICE_ERRORS = ['language-unavailable', 'voice-unavailable'];
// How long a read may take to start before it counts as silent: Chrome's online voices can need a
// second or two to load.
const START_TIMEOUT_MS = 5000;

// the utterance whose start is being waited for, and the timer that gives up on it
let watched: SpeechSynthesisUtterance | null = null;
let startTimer = 0;

const stopWatching = () => {
  window.clearTimeout(startTimer);
  watched = null;
};

/** Watches a read for the problems the student can't see: an error, or no start at all (no voices,
    or the browser's speech stuck). A read that starts clears a failure shown before. */
const watch = (utterance: SpeechSynthesisUtterance, language: UiLanguage) => {
  stopWatching();
  watched = utterance;
  startTimer = window.setTimeout(() => {
    if (watched !== utterance) {
      return;
    }

    watched = null;
    setProblem(
      window.speechSynthesis.getVoices().length
        ? { kind: 'failed', error: 'silent' }
        : { kind: 'noVoices' }
    );
  }, START_TIMEOUT_MS);

  const settle = () => {
    if (watched === utterance) {
      stopWatching();
    }
  };

  utterance.addEventListener('start', () => {
    settle();

    if (problem && problem.kind !== 'noVoice') {
      setProblem(null);
    }
  });
  utterance.addEventListener('end', settle);
  utterance.addEventListener('error', (event) => {
    settle();

    if (STOPPED_ERRORS.includes(event.error)) {
      return;
    }

    setProblem(
      NO_VOICE_ERRORS.includes(event.error)
        ? { kind: 'noVoice', language }
        : { kind: 'failed', error: event.error }
    );
  });
};

// Slow replay can override the default speed for one utterance.
const utteranceFor = (
  text: string,
  language: UiLanguage,
  speed = getSettings().speechSpeed
): SpeechSynthesisUtterance | null => {
  if (!hasBrowserSpeech) {
    return null;
  }

  const spoken = forSpeech(text);

  if (!spoken) {
    return null;
  }

  const utterance = new SpeechSynthesisUtterance(spoken);
  utterance.lang = LOCALES[language];
  utterance.rate = RATES[speed];
  const voice = voiceFor(language);

  if (voice) {
    utterance.voice = voice;
  }

  return utterance;
};

const TTS_CACHE_NAME = 'cahier-fr-tts-v1';
const MAX_MEMORY_URLS = 200;
const memoryAudioUrls = new Map<string, string>();
const inflightAudio = new Map<string, Promise<string>>();

// 44-byte silent PCM WAV so iOS Safari unlocks the reused HTMLAudioElement on a tap (blob: URL
// stays inside media-src 'self' blob: in vercel.json).
const SILENT_WAV_BYTES = new Uint8Array([
  82, 73, 70, 70, 36, 0, 0, 0, 87, 65, 86, 69, 102, 109, 116, 32, 16, 0, 0, 0, 1, 0, 1, 0, 68, 172,
  0, 0, 136, 88, 1, 0, 2, 0, 16, 0, 100, 97, 116, 97, 0, 0, 0, 0,
]);

let audioPlayer: HTMLAudioElement | null = null;
let audioUnlocked = false;
let silentWavUrl: string | null = null;
let finishActiveAudio: (() => void) | null = null;
let playbackToken = 0;

const getAudioPlayer = (): HTMLAudioElement | null => {
  if (!hasAudioElement) {
    return null;
  }

  if (!audioPlayer) {
    audioPlayer = new Audio();
    audioPlayer.preload = 'auto';
  }

  return audioPlayer;
};

const unlockAudioElement = () => {
  const player = getAudioPlayer();

  if (!player || audioUnlocked) {
    return;
  }

  if (!silentWavUrl) {
    silentWavUrl = URL.createObjectURL(new Blob([SILENT_WAV_BYTES], { type: 'audio/wav' }));
  }

  audioUnlocked = true;
  player.src = silentWavUrl;
  void player.play().catch(() => {
    audioUnlocked = false;
  });
};

const rememberAudioUrl = (key: string, url: string) => {
  if (memoryAudioUrls.has(key)) {
    memoryAudioUrls.delete(key);
  } else if (memoryAudioUrls.size >= MAX_MEMORY_URLS) {
    const first = memoryAudioUrls.keys().next();

    if (!first.done) {
      const oldestKey = first.value;
      const oldestUrl = memoryAudioUrls.get(oldestKey);
      memoryAudioUrls.delete(oldestKey);

      if (oldestUrl) {
        URL.revokeObjectURL(oldestUrl);
      }
    }
  }

  memoryAudioUrls.set(key, url);
};

const cacheRequestFor = (key: string) =>
  new Request(`${window.location.origin}/__tts_cache__/${encodeURIComponent(key)}`);

const readCachedAudioBlob = async (key: string): Promise<Blob | null> => {
  if (!('caches' in window)) {
    return null;
  }

  try {
    const store = await caches.open(TTS_CACHE_NAME);
    const cached = await store.match(cacheRequestFor(key));

    return cached ? await cached.blob() : null;
  } catch {
    return null;
  }
};

const writeCachedAudioBlob = async (key: string, blob: Blob): Promise<void> => {
  if (!('caches' in window)) {
    return;
  }

  try {
    const store = await caches.open(TTS_CACHE_NAME);
    await store.put(
      cacheRequestFor(key),
      new Response(blob, { headers: { 'content-type': 'audio/mpeg' } })
    );
  } catch {
    // Private browsing or quota errors: keep playing from the in-memory object URL.
  }
};

const fetchServerAudioUrl = (
  spoken: string,
  language: UiLanguage,
  speed: SpeechSpeed
): Promise<string> => {
  const key = `${language}:${speed}:${spoken}`;
  const inMemory = memoryAudioUrls.get(key);

  if (inMemory) {
    rememberAudioUrl(key, inMemory);

    return Promise.resolve(inMemory);
  }

  let pending = inflightAudio.get(key);

  if (!pending) {
    pending = (async () => {
      const cachedBlob = await readCachedAudioBlob(key);

      if (cachedBlob) {
        const cachedUrl = URL.createObjectURL(cachedBlob);
        rememberAudioUrl(key, cachedUrl);

        return cachedUrl;
      }

      const headers: Record<string, string> = { 'content-type': 'application/json' };
      const code = loadText('code');

      if (code) {
        headers['x-access-code'] = code;
      }

      const response = await fetch('/api/speech', {
        method: 'POST',
        headers,
        body: JSON.stringify({ text: spoken, language, speed }),
      });

      if (response.status === 401) {
        window.dispatchEvent(new Event('cahier:need-code'));
        throw new Error('access_code');
      }

      const contentType = response.headers.get('content-type') ?? '';

      if (!response.ok || !contentType.startsWith('audio/')) {
        throw new Error(`speech_${response.status}`);
      }

      const blob = await response.blob();
      void writeCachedAudioBlob(key, blob);
      const url = URL.createObjectURL(blob);
      rememberAudioUrl(key, url);

      return url;
    })().finally(() => {
      inflightAudio.delete(key);
    });
    inflightAudio.set(key, pending);
  }

  return pending;
};

const stopAudioElement = () => {
  if (finishActiveAudio) {
    const finish = finishActiveAudio;
    finishActiveAudio = null;
    finish();
  }

  if (audioPlayer) {
    audioPlayer.pause();
    audioPlayer.onended = null;
    audioPlayer.onerror = null;
  }
};

const playAudioUrl = (url: string, token: number): Promise<void> => {
  const player = getAudioPlayer();

  if (!player || token !== playbackToken) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    let settled = false;

    const done = () => {
      if (settled) {
        return;
      }

      settled = true;
      player.onended = null;
      player.onerror = null;

      if (finishActiveAudio === done) {
        finishActiveAudio = null;
      }

      resolve();
    };

    finishActiveAudio = done;
    player.onended = done;

    player.onerror = () => {
      if (settled) {
        return;
      }

      settled = true;
      player.onended = null;
      player.onerror = null;

      if (finishActiveAudio === done) {
        finishActiveAudio = null;
      }

      reject(new Error('audio_playback_failed'));
    };

    player.src = url;
    player.currentTime = 0;
    void player.play().catch((error: unknown) => {
      if (settled) {
        return;
      }

      settled = true;
      player.onended = null;
      player.onerror = null;

      if (finishActiveAudio === done) {
        finishActiveAudio = null;
      }

      reject(error instanceof Error ? error : new Error('audio_playback_failed'));
    });
  });
};

const speakWithBrowser = (text: string, language: UiLanguage, speed: SpeechSpeed) => {
  const utterance = utteranceFor(text, language, speed);

  if (!utterance) {
    return;
  }

  finishReading?.();
  checkVoice(language);
  playEvenWhenSilenced();
  window.speechSynthesis.cancel();
  watch(utterance, language);
  window.speechSynthesis.speak(utterance);
};

// Reads text aloud via server TTS when configured (with browser voice fallback when offline).
export const speak = (
  text: string,
  language: UiLanguage = 'fr',
  speed = getSettings().speechSpeed
) => {
  const spoken = forSpeech(text);

  if (!spoken) {
    return;
  }

  if (!serverSpeech || !hasAudioElement) {
    speakWithBrowser(text, language, speed);

    return;
  }

  const token = ++playbackToken;
  finishReading?.();
  stopAudioElement();

  if (hasBrowserSpeech) {
    stopWatching();
    window.speechSynthesis.cancel();
  }

  playEvenWhenSilenced();

  // Unlock on the tap before awaiting the network, so Safari permits playback when the MP3 arrives.
  if (!memoryAudioUrls.has(`${language}:${speed}:${spoken}`)) {
    unlockAudioElement();
  }

  // Decouple cached audio fetching from per-playback cancellation so rapid taps share one fetch.
  void fetchServerAudioUrl(spoken, language, speed)
    .then((url) => {
      if (token !== playbackToken) {
        return;
      }

      return playAudioUrl(url, token);
    })
    .then(() => {
      if (token === playbackToken && problem) {
        setProblem(null);
      }
    })
    .catch(() => {
      if (token !== playbackToken) {
        return;
      }

      speakWithBrowser(text, language, speed);
    });
};

// Exercises require server TTS or an installed browser voice before they can depend on audio.
export const hasReadyVoice = (language: UiLanguage): boolean =>
  (serverSpeech && hasAudioElement) || (hasBrowserSpeech && voiceFor(language) !== undefined);

const subscribeToVoices = (notify: () => void) => {
  serverSpeechListeners.add(notify);

  if (hasBrowserSpeech) {
    window.speechSynthesis.addEventListener('voiceschanged', notify);
  }

  return () => {
    serverSpeechListeners.delete(notify);

    if (hasBrowserSpeech) {
      window.speechSynthesis.removeEventListener('voiceschanged', notify);
    }
  };
};

const voiceLanguages = () => {
  const browserVoices = hasBrowserSpeech
    ? window.speechSynthesis
        .getVoices()
        .map((voice) => voice.lang)
        .join(',')
    : '';

  return `${serverSpeech ? 'server:' : ''}${browserVoices}`;
};

// Re-render controls when server speech turns on or the browser loads/changes its voices.
export const useVoiceAvailability = () => {
  const snapshot = useSyncExternalStore(subscribeToVoices, voiceLanguages, () => '');

  if (snapshot.startsWith('server:')) {
    return () => true;
  }

  const languages = new Set(snapshot.split(',').map(voiceLanguage));

  return (language: UiLanguage) => languages.has(language);
};

// the utterance being read, kept so the browser doesn't drop it (Chrome then never says it ended)
let reading: SpeechSynthesisUtterance | null = null;
let finishReading: (() => void) | null = null;
// A read that never reports its end still resolves; graded listening requires an actual end event.
const MS_PER_LETTER = 120;
const MIN_READ_MS = 1500;
const LISTENING_TIMEOUT_MARGIN_MS = 5000;

const speakAndWaitWithBrowser = (
  text: string,
  language: UiLanguage,
  requireVoice: boolean
): Promise<boolean> => {
  const utterance = utteranceFor(text, language);

  if (!utterance || !hasBrowserSpeech) {
    return Promise.resolve(false);
  }

  const hasBrowserVoice =
    voiceFor(language) !== undefined ||
    (!requireVoice && !window.speechSynthesis.getVoices().length);

  if (!hasBrowserVoice) {
    checkVoice(language);

    return Promise.resolve(false);
  }

  finishReading?.();

  return new Promise((resolve) => {
    let timer = 0;

    const finish = (completed: boolean) => {
      window.clearTimeout(timer);
      utterance.onend = null;
      utterance.onerror = null;

      if (reading === utterance) {
        reading = null;
        finishReading = null;
      }

      resolve(completed);
    };

    finishReading = () => finish(false);
    utterance.onend = () => finish(true);
    utterance.onerror = () => finish(false);
    timer = window.setTimeout(
      () => finish(false),
      Math.max(MIN_READ_MS, (utterance.text.length * MS_PER_LETTER) / utterance.rate) +
        (requireVoice ? LISTENING_TIMEOUT_MARGIN_MS : 0)
    );
    reading = utterance;
    playEvenWhenSilenced();
    window.speechSynthesis.cancel();
    watch(utterance, language);
    window.speechSynthesis.speak(utterance);
  });
};

/** True only when playback finished. Graded listening requires an installed fallback voice. */
export const speakAndWait = async (
  text: string,
  language: UiLanguage,
  requireVoice = false
): Promise<boolean> => {
  const spoken = forSpeech(text);

  if (!spoken) {
    return false;
  }

  if (!serverSpeech || !hasAudioElement) {
    return speakAndWaitWithBrowser(text, language, requireVoice);
  }

  const speed = getSettings().speechSpeed;
  const token = ++playbackToken;
  finishReading?.();
  stopAudioElement();

  if (hasBrowserSpeech) {
    stopWatching();
    window.speechSynthesis.cancel();
  }

  playEvenWhenSilenced();

  try {
    const url = await fetchServerAudioUrl(spoken, language, speed);

    if (token !== playbackToken) {
      return false;
    }

    await playAudioUrl(url, token);

    if (token === playbackToken && problem) {
      setProblem(null);
    }

    return token === playbackToken;
  } catch {
    if (token !== playbackToken) {
      return false;
    }

    return speakAndWaitWithBrowser(text, language, requireVoice);
  }
};

/** Unlocks audio playback on the tap that starts a read-through: iPhone Safari plays from a timer
    only after the page has played once in answer to a tap. */
export const unlockSpeech = () => {
  playEvenWhenSilenced();

  if (serverSpeech && hasAudioElement) {
    unlockAudioElement();

    return;
  }

  if (!hasBrowserSpeech) {
    return;
  }

  const silent = new SpeechSynthesisUtterance(' ');
  silent.volume = 0;
  window.speechSynthesis.speak(silent);
};

/** Stops whatever is being read aloud: on leaving a page and when the tab is hidden, so no word
    goes on playing over a page that has nothing to do with it. */
export const stopSpeaking = () => {
  playbackToken += 1;
  finishReading?.();
  stopAudioElement();

  if (hasBrowserSpeech) {
    stopWatching();
    window.speechSynthesis.cancel();
  }
};

// Subject pronouns that share a verb form across the supported study languages.
const SUBJECT_PRONOUN =
  '(?:il|elle|ils|elles|on|er|sie|es|lui|lei|él|ella|usted|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes|ele|ela|você|eles|elas|vocês|he|she|it)';
const SUBJECT_LIST = new RegExp(
  `(?<!\\p{L})(${SUBJECT_PRONOUN})(?:\\s*\\/\\s*${SUBJECT_PRONOUN}(?!\\p{L}))+`,
  'giu'
);

// "il/elle/on se lève" → "il se lève", "allé(e)s" → "allés": read one natural form, not the notation.
export const forSpeech = (text: string): string => {
  // Spaced slashes separate phrases. Keep shared predicates on subject lists.
  const alternatives = text.replace(SUBJECT_LIST, '$1').split(/\s+\/\s+/u)[0] ?? '';

  return alternatives
    .replace(/(\p{L}+)(?:\/\p{L}+)+/gu, '$1')
    .replace(/\([^)]*\)/g, '')
    .replace(/\s*[→—]\s*/g, ', ')
    .replace(/(['’])\s+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
};
