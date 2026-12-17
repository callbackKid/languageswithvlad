import { HttpError } from './http.js';

/* Server-side speech synthesis via Google Cloud Text-to-Speech (WaveNet).
   WaveNet gives 4M characters/month free and $4 per 1M characters after, with
   high-quality voices for all seven app languages. Audio is cached in memory on
   each warm serverless instance and in the browser's Cache Storage so each word
   or phrase is synthesized once. */

export const SPEECH_LANGUAGES = ['fr', 'en', 'de', 'es', 'pt', 'it', 'ru'] as const;
export type SpeechLanguage = (typeof SPEECH_LANGUAGES)[number];

export const SPEECH_SPEEDS = ['normal', 'slow'] as const;
export type SpeechSpeed = (typeof SPEECH_SPEEDS)[number];

type VoiceSpec = {
  languageCode: string;
  name: string;
};

// Active Google Cloud WaveNet voices for every learned and translation language.
const VOICES: Record<SpeechLanguage, VoiceSpec> = {
  fr: { languageCode: 'fr-FR', name: 'fr-FR-Wavenet-F' },
  en: { languageCode: 'en-GB', name: 'en-GB-Wavenet-F' },
  de: { languageCode: 'de-DE', name: 'de-DE-Wavenet-G' },
  es: { languageCode: 'es-ES', name: 'es-ES-Wavenet-F' },
  pt: { languageCode: 'pt-PT', name: 'pt-PT-Wavenet-E' },
  it: { languageCode: 'it-IT', name: 'it-IT-Wavenet-E' },
  ru: { languageCode: 'ru-RU', name: 'ru-RU-Wavenet-C' },
};

// Google Cloud TTS obeys speakingRate cleanly, unlike browser speechSynthesis.
const RATES: Record<SpeechSpeed, number> = { normal: 1.0, slow: 0.72 };

const TTS_ENDPOINT = 'https://texttospeech.googleapis.com/v1/text:synthesize';
const TTS_TIMEOUT_MS = 12_000;
const LOGGED_DETAIL = 300;
// Bounded in-memory LRU cache per warm instance so repeated words don't re-call Google.
const MAX_CACHE_ENTRIES = 200;

export const MAX_SPEECH_TEXT = 500;

export class SpeechError extends HttpError {}

export const ttsConfigured = (): boolean => Boolean(process.env.GOOGLE_TTS_API_KEY);

const cache = new Map<string, Buffer>();

const cacheGet = (key: string): Buffer | undefined => {
  const hit = cache.get(key);
  if (!hit) {
    return undefined;
  }
  cache.delete(key);
  cache.set(key, hit);
  return hit;
};

const cacheSet = (key: string, audio: Buffer) => {
  if (cache.size >= MAX_CACHE_ENTRIES) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) {
      cache.delete(oldest);
    }
  }
  cache.set(key, audio);
};

export const asSpeechLanguage = (value: unknown): SpeechLanguage | null => {
  if (typeof value !== 'string') {
    return null;
  }
  const normalized = value.trim().toLowerCase();
  return SPEECH_LANGUAGES.includes(normalized as SpeechLanguage)
    ? (normalized as SpeechLanguage)
    : null;
};

export const asSpeechSpeed = (value: unknown): SpeechSpeed => {
  if (value === 'slow') {
    return 'slow';
  }
  return 'normal';
};

/** Synthesizes spoken MP3 audio for one word or short phrase using Google Cloud WaveNet. */
export const synthesizeSpeech = async (
  spoken: string,
  language: SpeechLanguage,
  speed: SpeechSpeed
): Promise<Buffer> => {
  const apiKey = process.env.GOOGLE_TTS_API_KEY;
  if (!apiKey) {
    throw new SpeechError(501, 'speech_off');
  }

  const key = `${language}:${speed}:${spoken}`;
  const cached = cacheGet(key);
  if (cached) {
    return cached;
  }

  const voice = VOICES[language];
  const response = await fetch(`${TTS_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
    method: 'POST',
    signal: AbortSignal.timeout(TTS_TIMEOUT_MS),
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      input: { text: spoken },
      voice: { languageCode: voice.languageCode, name: voice.name },
      audioConfig: {
        audioEncoding: 'MP3',
        speakingRate: RATES[speed],
      },
    }),
  });

  if (!response.ok) {
    console.error(
      'Google TTS error',
      response.status,
      (await response.text().catch(() => '')).slice(0, LOGGED_DETAIL)
    );
    if (response.status === 429) {
      throw new SpeechError(429, 'too_many');
    }
    throw new SpeechError(502, 'speech_failed');
  }

  const data = (await response.json().catch(() => null)) as { audioContent?: unknown } | null;
  if (!data || typeof data.audioContent !== 'string' || !data.audioContent) {
    throw new SpeechError(502, 'speech_failed');
  }

  const audio = Buffer.from(data.audioContent, 'base64');
  cacheSet(key, audio);
  return audio;
};
