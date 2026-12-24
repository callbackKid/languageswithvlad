import type { VercelRequest, VercelResponse } from '@vercel/node';

import { type StructuredPrompt, FAST_MODEL, MODEL, claudeJSON } from './_lib/claude.js';
import { asFields, asLevel, asLevels, checkPost, checkTeacher, fail, text } from './_lib/http.js';
import {
  analysisPrompt,
  asExplainLanguage,
  asLanguage,
  asTranslationRequest,
  asVerbLanguage,
  conjugationPrompt,
  discussionPrompt,
  exercisePrompt,
  grammarPracticePrompt,
  homeworkPrompt,
  lessonExtrasPrompt,
  phoneticsPracticePrompt,
  phoneticsPrompt,
  wordGroupsPrompt,
} from './_lib/prompts.js';

// Longest lesson read in one go; a longer one is refused instead of being cut silently.
const MAX_LESSON_LENGTH = 20_000;
const PRACTICE_SENTENCES = 8;
// questions in a round on one pronunciation point
const PHONETICS_QUESTIONS = 8;
/** The longest answer for each action, in tokens: room for its biggest answer (a long lesson's
   words, 15 questions with explanations), and a cap on what one request can cost. */
const LESSON_TOKENS = 16000;
const PRACTICE_TOKENS = 4000;
// a phonetics round thinks longer (IPA, options that must not sound alike) and thinking counts
// towards the limit: at 4000 a round on "e muet" was cut off mid-JSON
const PHONETICS_PRACTICE_TOKENS = 12000;
const HOMEWORK_TOKENS = 3000;
const EXERCISE_TOKENS = 6000;
const GROUPS_TOKENS = 4000;
const CONJUGATION_TOKENS = 3000;
const DISCUSSION_TOKENS = 5000;
const MAX_INFINITIVE_LENGTH = 60;
const MAX_CONJUGATION_TRANSLATION_LENGTH = 100;
// Keep in step with MAX_TOPIC_LENGTH in src/widgets/discussion/model/topics.ts.
const MAX_TOPIC_LENGTH = 120;
// a grammar or phonetics point's title, summary, rules and examples as the tab shows them
const MAX_TITLE_LENGTH = 200;
const MAX_SUMMARY_LENGTH = 600;
const MAX_PHONETICS_RULES = 8;
const MAX_PHONETICS_RULE_LENGTH = 240;
const MAX_PHONETICS_EXAMPLES = 8;
const MAX_PHONETICS_EXAMPLE_LENGTH = 120;
// the key words (★) named in made homework: at most this many, each this long
const MAX_KEY_WORDS = 20;
const MAX_KEY_WORD_LENGTH = 80;
/** Sentences to translate in made homework: what the teacher picks, within the app's range
    (src/features/make-homework/model/makeHomework.ts). */
const MIN_TRANSLATE_SENTENCES = 2;
const MAX_TRANSLATE_SENTENCES = 8;
const DEFAULT_TRANSLATE_SENTENCES = 4;
// a made exercise: its questions and the grammar point as the teacher types it (both keep in step
// with src/features/make-exercise/ui/MakeExercise.tsx), and the lesson's words it practises
const MIN_EXERCISE_QUESTIONS = 3;
const MAX_EXERCISE_QUESTIONS = 15;
const DEFAULT_EXERCISE_QUESTIONS = 8;
const MAX_GRAMMAR_LENGTH = 200;
const MAX_EXERCISE_WORDS = 30;
// words sorted into groups in one request (keep in step with src/widgets/word-list/model/wordGroups.ts), each word
// and translation this long, and the group names the student's other words already have
const MAX_GROUP_WORDS = 60;
const MAX_WORD_LENGTH = 80;
const MAX_TRANSLATION_LENGTH = 120;
const MAX_KNOWN_GROUPS = 40;
const MAX_GROUP_NAME_LENGTH = 60;

const asList = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

/* Everything Claude prepares from one lesson, in one function (Vercel's free plan allows 12):
   - "words" (the default): its words with translations, synonym and antonym pairs, and verbs;
   - "extras": its grammar points, homework and exercises from the book;
   - "phonetics": its pronunciation points, read when its Phonetics tab is first opened;
   - "phonetics-practice": choice questions on one of its pronunciation points;
   - "practice": gap sentences on one of its grammar points;
   - "homework": homework for the next lesson, made from its words and grammar;
   - "exercise": a mixed exercise made in lesson mode, on a grammar point and/or words;
   - "groups": a lesson's or the student's words sorted into groups by meaning;
   - "conjugate": a verb's conjugation tables;
   - "discussion": a discussion question for the start of a lesson. */
const handler = async (request: VercelRequest, response: VercelResponse) => {
  try {
    if (!(await checkPost(request, response, 'ai'))) {
      return;
    }

    const fields = asFields(request.body);
    const action = fields.action ?? 'words';

    if (action === 'conjugate') {
      const infinitive = typeof fields.inf === 'string' ? fields.inf.trim() : '';
      const ru = text(fields.ru, MAX_CONJUGATION_TRANSLATION_LENGTH);

      if (!infinitive || infinitive.length > MAX_INFINITIVE_LENGTH) {
        return response.status(400).json({ error: 'bad_request' });
      }

      // an app from before German verb tables sends no language: its verbs are French
      const language = fields.language === undefined ? 'fr' : asVerbLanguage(fields.language);

      if (!language) {
        return response.status(400).json({ error: 'bad_request' });
      }

      const fresh = fields.fresh === true;

      return response
        .status(200)
        .json(
          await claudeJSON(
            conjugationPrompt(infinitive, ru, language, asExplainLanguage(fields.translateTo)),
            { model: MODEL, maxTokens: CONJUGATION_TOKENS, cache: !fresh }
          )
        );
    }

    if (action === 'discussion') {
      const level = asLevel(fields.level);

      if (!level) {
        return response.status(400).json({ error: 'bad_request' });
      }

      const prompt = discussionPrompt({
        language: asLanguage(fields.language),
        level,
        topic: text(fields.topic, MAX_TOPIC_LENGTH),
        grammar: text(fields.grammar, MAX_TOPIC_LENGTH),
        explainIn: asExplainLanguage(fields.explainIn),
        translateTo: asExplainLanguage(fields.translateTo),
      });

      // a new question every time, so no caching
      return response
        .status(200)
        .json(
          await claudeJSON(prompt, { model: MODEL, maxTokens: DISCUSSION_TOKENS, cache: false })
        );
    }

    if (action === 'practice') {
      const title = text(fields.title, MAX_TITLE_LENGTH);

      if (!title) {
        return response.status(400).json({ error: 'nothing_sent' });
      }

      const prompt = grammarPracticePrompt({
        language: asLanguage(fields.language),
        level: asLevel(fields.level) ?? 'A2',
        title,
        summary: text(fields.summary, MAX_SUMMARY_LENGTH),
        count: PRACTICE_SENTENCES,
        explainIn: asExplainLanguage(fields.explainIn),
        translateTo: asExplainLanguage(fields.translateTo),
      });

      return response
        .status(200)
        .json(await claudeJSON(prompt, { model: MODEL, maxTokens: PRACTICE_TOKENS }));
    }

    if (action === 'phonetics-practice') {
      const title = text(fields.title, MAX_TITLE_LENGTH);

      if (!title) {
        return response.status(400).json({ error: 'nothing_sent' });
      }

      const rules = asList(fields.rules)
        .slice(0, MAX_PHONETICS_RULES)
        .map((rule: unknown) => text(rule, MAX_PHONETICS_RULE_LENGTH))
        .filter(Boolean);
      const examples = asList(fields.examples)
        .slice(0, MAX_PHONETICS_EXAMPLES)
        .map((example: unknown) => text(example, MAX_PHONETICS_EXAMPLE_LENGTH))
        .filter(Boolean);
      const prompt = phoneticsPracticePrompt({
        language: asLanguage(fields.language),
        level: asLevel(fields.level) ?? 'A2',
        title,
        summary: text(fields.summary, MAX_SUMMARY_LENGTH),
        rules,
        examples,
        count: PHONETICS_QUESTIONS,
        explainIn: asExplainLanguage(fields.explainIn),
      });

      // asked again for another round: never the same questions twice
      return response.status(200).json(
        await claudeJSON(prompt, {
          model: MODEL,
          maxTokens: PHONETICS_PRACTICE_TOKENS,
          cache: false,
        })
      );
    }

    if (action === 'homework') {
      // making homework is the teacher's tool
      if (!(await checkTeacher(request, response))) {
        return;
      }

      const lesson = typeof fields.body === 'string' ? fields.body : '';

      if (!lesson.trim()) {
        return response.status(400).json({ error: 'nothing_sent' });
      }

      if (lesson.length > MAX_LESSON_LENGTH) {
        return response.status(413).json({ error: 'lesson_too_long' });
      }

      const keyWords = asList(fields.keyWords)
        .slice(0, MAX_KEY_WORDS)
        .map((word: unknown) => text(word, MAX_KEY_WORD_LENGTH))
        .filter(Boolean);
      const prompt = homeworkPrompt({
        body: lesson,
        keyWords,
        level: asLevel(fields.level) ?? 'A2',
        sentences: sentenceCount(fields.sentences),
        translation: asTranslationRequest(fields),
      });

      // asked again for another version: never the same answer twice
      return response
        .status(200)
        .json(await claudeJSON(prompt, { model: MODEL, maxTokens: HOMEWORK_TOKENS, cache: false }));
    }

    if (action === 'exercise') {
      const grammar = text(fields.grammar, MAX_GRAMMAR_LENGTH);
      const words = asList(fields.words)
        .slice(0, MAX_EXERCISE_WORDS)
        .map((word: unknown) => text(word, MAX_KEY_WORD_LENGTH))
        .filter(Boolean);

      if (!grammar && !words.length) {
        return response.status(400).json({ error: 'nothing_sent' });
      }

      const prompt = exercisePrompt({
        language: asLanguage(fields.language),
        level: asLevel(fields.level) ?? 'A2',
        grammar,
        words,
        count: questionCount(fields.count),
        translateTo: asExplainLanguage(fields.translateTo),
        explainIn: asExplainLanguage(fields.explainIn),
      });

      // asked again for another exercise: never the same questions twice
      return response
        .status(200)
        .json(await claudeJSON(prompt, { model: MODEL, maxTokens: EXERCISE_TOKENS, cache: false }));
    }

    if (action === 'groups') {
      const words = asList(fields.words)
        .slice(0, MAX_GROUP_WORDS)
        .map(asFields)
        .map((word) => ({
          fr: text(word.fr, MAX_WORD_LENGTH),
          ru: text(word.ru, MAX_TRANSLATION_LENGTH),
        }))
        .filter((word) => word.fr);

      if (!words.length) {
        return response.status(400).json({ error: 'nothing_sent' });
      }

      const known = asList(fields.known)
        .slice(0, MAX_KNOWN_GROUPS)
        .map((name: unknown) => text(name, MAX_GROUP_NAME_LENGTH))
        .filter(Boolean);
      const prompt = wordGroupsPrompt(words, known, asExplainLanguage(fields.explainIn));

      return response
        .status(200)
        .json(await claudeJSON(prompt, { model: FAST_MODEL, maxTokens: GROUPS_TOKENS }));
    }

    if (action !== 'words' && action !== 'extras' && action !== 'phonetics') {
      return response.status(400).json({ error: 'bad_request' });
    }

    const body = typeof fields.body === 'string' ? fields.body : '';

    if (!body.trim()) {
      return response.status(400).json({ error: 'nothing_sent' });
    }

    if (body.length > MAX_LESSON_LENGTH) {
      return response.status(413).json({ error: 'lesson_too_long' });
    }

    const fresh = fields.fresh === true;
    const levels = asLevels(fields.levels);
    let prompt: StructuredPrompt;

    if (action === 'extras') {
      prompt = lessonExtrasPrompt(body, asExplainLanguage(fields.explainIn), levels);
    } else if (action === 'phonetics') {
      prompt = phoneticsPrompt(body, asExplainLanguage(fields.explainIn), levels);
    } else {
      prompt = analysisPrompt(body, levels, asTranslationRequest(fields));
    }

    return response
      .status(200)
      .json(await claudeJSON(prompt, { model: MODEL, maxTokens: LESSON_TOKENS, cache: !fresh }));
  } catch (error) {
    return fail(response, error);
  }
};

export default handler;

const questionCount = (value: unknown): number => {
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    return DEFAULT_EXERCISE_QUESTIONS;
  }

  return Math.min(MAX_EXERCISE_QUESTIONS, Math.max(MIN_EXERCISE_QUESTIONS, value));
};

const sentenceCount = (value: unknown): number => {
  if (typeof value !== 'number' || !Number.isInteger(value)) {
    return DEFAULT_TRANSLATE_SENTENCES;
  }

  return Math.min(MAX_TRANSLATE_SENTENCES, Math.max(MIN_TRANSLATE_SENTENCES, value));
};
