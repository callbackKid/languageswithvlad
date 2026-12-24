import {
  type Language,
  type VerbLanguage,
  getSettings,
  getTeacherCode,
  translationFields,
  translationLanguage,
} from '@/shared/config';
import { type UiLanguage, common, getUiLanguage, translator } from '@/shared/i18n';
import { type ImagePayload } from '@/shared/lib/image';
import { asObject } from '@/shared/lib/json';
import { asFields, loadText } from '@/shared/lib/storage';

export * from './boardSync';

export type FeedbackKind = 'bug' | 'idea' | 'other';
export type FeedbackReport = {
  kind: FeedbackKind;
  message: string;
  // how to reach the student: a name, Telegram or email; optional
  contact: string;
  images: ImagePayload[];
  // filled in by the app, so the teacher knows where it happened
  page: string;
  docTitle: string;
  browser: string;
  sentAt: string;
};

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string
  ) {
    super(message);
  }
}

// teacherCode replaces the saved one, to check a code before it is kept.
const request = async (
  path: string,
  init?: RequestInit,
  teacherCode?: string
): Promise<unknown> => {
  const headers: Record<string, string> = { 'content-type': 'application/json' };
  const code = loadText('code');

  if (code) {
    headers['x-access-code'] = code;
  }

  const teacher = teacherCode ?? getTeacherCode();

  if (teacher) {
    headers['x-teacher-code'] = teacher;
  }

  let response: Response;

  try {
    response = await fetch(path, { ...init, headers });
  } catch {
    throw new ApiError(0, 'offline', translator(common).t('offline'));
  }

  const data: unknown = await response.json().catch(() => null);
  // An abandoned document read must not dispatch an access-code error for the new selection.
  init?.signal?.throwIfAborted();

  // Vite alone (yarn dev) answers /api/* with index.html and a 200.
  if (response.ok && data === null) {
    throw new ApiError(response.status, 'no_api', translator(common).t('noServer'));
  }

  if (!response.ok) {
    const fields = asObject(data);
    const errorCode = typeof fields.error === 'string' ? fields.error : '';
    throw new ApiError(response.status, errorCode, messageFor(response.status, errorCode, fields));
  }

  return data;
};

type CommonKey = keyof (typeof common)['en'];
// The text in common.ts for each error code the server sends (api/), so every error the student
// sees is in the interface language.
const ERROR_TEXTS: Record<string, CommonKey> = {
  teacher_code: 'teacherOnly',
  not_shared: 'notShared',
  not_found: 'docNotFound',
  bad_id: 'badDocLink',
  unreachable: 'docUnreachable',
  delivery_failed: 'deliveryFailed',
  lesson_not_found: 'lessonNotFound',
  google_off: 'googleOff',
  google_key: 'googleKey',
  google_no_edit: 'googleNoEdit',
  google_unreachable: 'googleUnreachable',
  google_rejected: 'googleRejected',
  notion_off: 'notionOff',
  notion_token: 'notionToken',
  notion_not_shared: 'notionNotShared',
  notion_no_write: 'notionNoWrite',
  notion_unreachable: 'notionUnreachable',
  notion_validation: 'notionUnreachable',
  nothing_sent: 'nothingSent',
  bad_request: 'badRequest',
  method: 'badRequest',
  lesson_too_long: 'lessonTooLong',
  too_long: 'tooLong',
  not_pdf: 'notPdf',
  picture_type: 'pictureType',
  pictures_too_large: 'picturesTooLarge',
  too_many_pictures: 'tooManyPictures',
  zoom_off: 'zoomOff',
  bad_meeting_number: 'badMeetingNumber',
  jitsi_off: 'jitsiOff',
  bad_room: 'badRoom',
  feedback_off: 'feedbackOff',
  claude_off: 'claudeOff',
  claude_busy: 'busy',
  claude_unreadable: 'unreadable',
  claude_failed: 'somethingWrong',
  speech_off: 'speechOff',
  speech_failed: 'speechUnavailable',
  too_many: 'tooMany',
  server_error: 'somethingWrong',
};

/** The error in the interface language: by its code, or by the status for an answer without one
    (a timeout, a proxy). An English sentence from a server older than the app is shown as it is. */
const messageFor = (status: number, errorCode: string, fields: Record<string, unknown>): string => {
  const { t } = translator(common);

  if (status === 401 && (!errorCode || errorCode === 'access_code')) {
    window.dispatchEvent(new Event('cahier:need-code'));

    return t('enterCode');
  }

  const key = ERROR_TEXTS[errorCode];

  if (key) {
    return t(key, {
      email: typeof fields.email === 'string' ? fields.email : '',
      count: Number(fields.count) || 0,
    });
  }

  if (status === 429) {
    return t('tooMany');
  }

  if (status === 503) {
    return t('busy');
  }

  if (status === 502) {
    return t('unreadable');
  }

  if (status >= 500) {
    return t('somethingWrong');
  }

  return errorCode && errorCode.length > 3 && !/^[a-z_]+$/.test(errorCode)
    ? errorCode
    : t('somethingWrong');
};

/** Identical analyses already on their way share one request (the lesson page and the word bank
    can ask for the same lesson at once; React's dev mode runs effects twice). The translation
    language is part of the key: an answer in Russian never stands in for one in English. Claude
    finds out the lesson's language itself, so it gets the fallback for a lesson in translateTo. */
const inflight = new Map<string, Promise<unknown>>();

const analyzeOnce = (body: string, fresh: boolean): Promise<unknown> => {
  const { levels, translateTo } = getSettings();
  const { translateFallback } = translationFields(translateTo);
  const cacheKey = `${fresh ? 1 : 0}:${translateTo}:${translateFallback}:${body}`;
  let pending = inflight.get(cacheKey);

  if (!pending) {
    pending = request('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({
        body,
        fresh,
        levels,
        translateTo,
        translateFallback,
      }),
    }).finally(() => inflight.delete(cacheKey));
    inflight.set(cacheKey, pending);
  }

  return pending;
};

const invalidResponse = (): never => {
  throw new ApiError(502, 'bad_response', translator(common).t('unreadable'));
};

const health = async (teacherCode?: string) => {
  const data = asObject(await request('/api/health', undefined, teacherCode));

  if (typeof data.needsCode !== 'boolean' || typeof data.ai !== 'boolean') {
    return invalidResponse();
  }

  return {
    needsCode: data.needsCode,
    teacherCode: data.teacherCode === true,
    teacher: data.teacher === true,
    ai: data.ai,
    docWriter: typeof data.docWriter === 'string' ? data.docWriter : null,
    feedback: data.feedback === true,
    zoom: data.zoom === true,
    jitsi: typeof data.jitsi === 'string' ? data.jitsi : null,
    notion: data.notion === true,
    speech: data.speech === true,
    board: asFields(data.board, { url: 'string', key: 'string' }),
  };
};

const confirmWrite = (data: unknown) =>
  asObject(data).ok === true ? { ok: true } : invalidResponse();

// The parts of a book page a lesson can take; keep in step with BOOK_PARTS in api/_lib/prompts.ts.
export const BOOK_PARTS = ['exercises', 'text', 'grammar'] as const;
export type BookPart = (typeof BOOK_PARTS)[number];

export const api = {
  health: () => health(),
  checkTeacher: async (teacherCode: string) => (await health(teacherCode)).teacher,
  zoomSignature: (meetingNumber: string) =>
    request('/api/call-token', {
      method: 'POST',
      body: JSON.stringify({ kind: 'zoom', meetingNumber }),
    }).then((data) => asFields(data, { signature: 'string' }) ?? invalidResponse()),
  // a token for one Jitsi room; the server makes the teacher its moderator
  jitsiToken: (room: string, name: string) =>
    request('/api/call-token', {
      method: 'POST',
      body: JSON.stringify({ kind: 'jitsi', room, name }),
    }).then((data) => asFields(data, { token: 'string', roomName: 'string' }) ?? invalidResponse()),
  feedback: (report: FeedbackReport) =>
    request('/api/feedback', { method: 'POST', body: JSON.stringify(report) }).then(confirmWrite),
  // adds a new lesson at the end of the document, or, with a lesson key, lines under that lesson
  append: (docId: string, text: string, lesson?: string) =>
    request('/api/append', {
      method: 'POST',
      body: JSON.stringify({ docId, text, lesson }),
    }).then(confirmWrite),
  doc: (id: string, signal?: AbortSignal) =>
    request(`/api/doc?id=${encodeURIComponent(id)}`, { signal: signal ?? null }).then(
      (data) => asFields(data, { title: 'string', text: 'string' }) ?? invalidResponse()
    ),
  analyze: (body: string, fresh = false) => analyzeOnce(body, fresh),
  // the grammar, homework and book exercises of a lesson, explained in the interface language
  lessonExtras: (body: string, explainIn: string, fresh = false) =>
    request('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({
        action: 'extras',
        body,
        explainIn,
        fresh,
        levels: getSettings().levels,
      }),
    }),
  lessonPhonetics: (body: string, explainIn: string) =>
    request('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ action: 'phonetics', body, explainIn, levels: getSettings().levels }),
    }),
  phoneticsPractice: (options: {
    language: Language;
    level: string;
    title: string;
    summary: string;
    rules?: string[];
    examples?: string[];
    explainIn: string;
  }) =>
    request('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ action: 'phonetics-practice', ...options }),
    }),
  grammarPractice: (options: {
    language: Language;
    level: string;
    title: string;
    summary: string;
    explainIn: string;
  }) =>
    request('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({
        action: 'practice',
        ...options,
        translateTo: translationLanguage(options.language),
      }),
    }),
  // book pages copied out for a lesson: the parts asked for, never their answers
  bookExercises: (pages: { images: ImagePayload[] } | { data: string }, parts: BookPart[]) =>
    request('/api/paper', {
      method: 'POST',
      body: JSON.stringify({ kind: 'exercises', parts, ...pages }),
    }),
  // ru is the verb's translation in translateTo, the language the tables are translated into
  conjugate: (
    infinitive: string,
    ru: string,
    language: VerbLanguage,
    translateTo: UiLanguage,
    fresh = false
  ) =>
    request('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({
        action: 'conjugate',
        inf: infinitive,
        ru,
        language,
        translateTo,
        fresh,
      }),
    }),
  photo: (image: ImagePayload) =>
    request('/api/paper', {
      method: 'POST',
      body: JSON.stringify({
        kind: 'underlined',
        images: [image],
        levels: getSettings().levels,
        ...translationFields(),
      }),
    }),
  translatePhoto: (image: ImagePayload, translateTo?: UiLanguage) =>
    request('/api/paper', {
      method: 'POST',
      body: JSON.stringify({
        kind: 'translate',
        images: [image],
        ...translationFields(translateTo),
      }),
    }),
  discussion: (options: {
    language: Language;
    level: string;
    topic: string;
    grammar: string;
    explainIn: string;
  }) =>
    request('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({
        action: 'discussion',
        ...options,
        translateTo: translationLanguage(options.language),
      }),
    }),
  textbook: (data: string) =>
    request('/api/paper', {
      method: 'POST',
      body: JSON.stringify({
        kind: 'textbook',
        data,
        levels: getSettings().levels,
        ...translationFields(),
      }),
    }),
  transcribe: (images: ImagePayload[]) =>
    request('/api/paper', {
      method: 'POST',
      body: JSON.stringify({ kind: 'handwritten', images }),
    }),
  // an exercise made in lesson mode
  exercise: (options: {
    language: Language;
    level: string;
    grammar: string;
    words: string[];
    count: number;
  }) =>
    request('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({
        action: 'exercise',
        ...options,
        translateTo: translationLanguage(options.language),
        // the title is shown among the interface's texts
        explainIn: getUiLanguage(),
      }),
    }),
  /** a word or phrase selected anywhere in the app: explained in its sentence, defined, with
      examples, in translation (already resolved for its language; the card is saved under it) */
  word: (selection: string, context: string, translation: UiLanguage, language?: Language) =>
    request('/api/text', {
      method: 'POST',
      body: JSON.stringify({
        action: 'word',
        selection,
        context,
        ...(language && { language }),
        levels: getSettings().levels,
        ...translationFields(translation),
      }),
    }),
  // a pasted text translated, paragraph by paragraph
  translate: (text: string) =>
    request('/api/text', {
      method: 'POST',
      body: JSON.stringify({ action: 'translate', text, ...translationFields() }),
    }),
  // vocabulary, questions and true-or-false statements built from a pasted text
  study: (text: string, levels: Record<Language, string>) =>
    request('/api/text', {
      method: 'POST',
      body: JSON.stringify({ action: 'study', text, levels, ...translationFields() }),
    }),
  /** homework for the next lesson, made by Claude from a lesson's words and grammar; its
      sentences to translate are in translateTo (Make homework's own choice) */
  makeHomework: ({
    translateTo,
    ...input
  }: {
    body: string;
    keyWords: string[];
    level: string;
    sentences: number;
    translateTo: UiLanguage;
  }) =>
    request('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ action: 'homework', ...input, ...translationFields(translateTo) }),
    }),
  checkWriting: (input: { task: string; text: string; level: string; explainIn: string }) =>
    request('/api/text', {
      method: 'POST',
      body: JSON.stringify({ action: 'correct', ...input }),
    }),
  // words sorted into groups by meaning, named in the interface language; known: the names in use
  wordGroups: (words: { fr: string; ru: string }[], known: string[], explainIn: string) =>
    request('/api/analyze', {
      method: 'POST',
      body: JSON.stringify({ action: 'groups', words, known, explainIn }),
    }),
  gaps: (words: { fr: string; ru: string }[], language: Language, level: string) =>
    request('/api/gaps', {
      method: 'POST',
      body: JSON.stringify({ words, language, level, translateTo: translationLanguage(language) }),
    }),
  phrases: (words: { fr: string; ru: string }[], language: Language, level: string) =>
    request('/api/gaps', {
      method: 'POST',
      body: JSON.stringify({
        kind: 'phrases',
        words,
        language,
        level,
        translateTo: translationLanguage(language),
      }),
    }),
  // sentences in the translation language to translate into the language of the words
  translateSentences: (words: { fr: string; ru: string }[], language: Language, level: string) =>
    request('/api/gaps', {
      method: 'POST',
      body: JSON.stringify({
        kind: 'translate',
        words,
        language,
        level,
        translateTo: translationLanguage(language),
      }),
    }),
  // whether a translation that matched none of the accepted ones is right after all, with a tip
  checkTranslation: (input: {
    source: string;
    accepted: string[];
    answer: string;
    language: Language;
    level: string;
  }) =>
    request('/api/gaps', {
      method: 'POST',
      body: JSON.stringify({
        kind: 'translate-check',
        ...input,
        explainIn: translationLanguage(input.language),
      }),
    }),
};
