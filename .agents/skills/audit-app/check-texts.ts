// Checks every interface text (src/shared/i18n/messages/*.ts and a slice's i18n/*.ts) and every News entry in all seven languages
// for what the type checker can't see: placeholders and tags that differ from English, plural forms
// a language needs, quotes and apostrophes of the wrong kind, "..." instead of "…", texts left in
// English, stray spaces. Prints one line per finding; the exit code is 1 when there are any.
//
// npx tsx .agents/skills/audit-app/check-texts.ts [--only <file>]
import { readdirSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { isObject } from '@/shared/lib/json';

// Stub Vite's virtual catalog module so message files can be imported directly under tsx.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'virtual:interface-catalogs') {
      return {
        url: 'data:text/javascript,export const getInterfaceCatalogUrl = () => ""; export const startupErrors = {};',
        shortCircuit: true,
      };
    }

    return nextResolve(specifier, context);
  },
});

type Message = string | Record<string, string>;
type Dictionary = Record<string, Record<string, Message>>;

const isMessage = (value: unknown): value is Message =>
  typeof value === 'string' ||
  (isObject(value) && Object.values(value).every((form) => typeof form === 'string'));

const isDictionary = (value: Record<string, unknown>): value is Dictionary =>
  Object.values(value).every(
    (messages) => isObject(messages) && Object.values(messages).every(isMessage)
  );

const ROOT = process.cwd();
// the shared texts, and the texts that belong to one slice (src/pages/call/i18n/game.ts)
const TEXT_FILE = /^(shared\/i18n\/messages|[a-z]+\/[a-z-]+\/i18n)\/[a-zA-Z]+\.ts$/;
const LANGUAGES = ['en', 'ru', 'fr', 'de', 'es', 'pt', 'it'] as const;
// the plural forms each language needs for whole counts (Intl.PluralRules, ignoring `many` for
// millions in French, Spanish, Italian and Portuguese, where `other` is the right fallback)
const PLURAL_FORMS: Record<string, string[]> = {
  en: ['one', 'other'],
  ru: ['one', 'few', 'many', 'other'],
  fr: ['one', 'other'],
  de: ['one', 'other'],
  es: ['one', 'other'],
  pt: ['one', 'other'],
  it: ['one', 'other'],
};
// quotes a language must not use (CODE_STYLE.md, Texts); straight " is wrong everywhere
const WRONG_QUOTES: Record<string, RegExp> = {
  en: /[«»„]/,
  ru: /[“”„]/,
  fr: /[“”„]/,
  de: /[«»”]/,
};
// texts this short, or made only of these, are the same in every language on purpose
const SAME_EVERYWHERE =
  /^[\s\p{P}\p{S}\p{N}{}A-Z0-9]*$|^(Claude|Anki|Zoom|Notion|Google|Telegram|OK|PDF|A\d|B\d|C\d)/u;
const MIN_UNTRANSLATED_LENGTH = 14;
// Documented intentional exceptions (audit-app/SKILL.md), matched by exact location and rule so
// any other problem on the same key is still reported.
const KNOWN_FALSE_POSITIVES = new Set([
  'pages/call/i18n/game.ts game.fr.points: same as English (untranslated?)',
  'pages/level-test/i18n/levelTest.ts levelTest.fr.questionCount: same as English (untranslated?)',
  'pages/level-test/i18n/levelTest.ts levelTest.fr.questionCountA1: same as English (untranslated?)',
  'pages/level-test/i18n/levelTest.ts levelTest.fr.questionCountA2: same as English (untranslated?)',
  'pages/tutorial/i18n/tutorial.ts tutorial.fr.header.step2: French needs a (no-break) space before ; : ! ?',
  'pages/tutorial/i18n/tutorial.ts tutorial.fr.home.tip1: French needs a (no-break) space before ; : ! ?',
  'shared/i18n/messages/app.ts app.fr.nextUnconfirmedHint: French needs a (no-break) space before ; : ! ?',
  'news.ts 2026-11-22#11.fr: French needs a (no-break) space before ; : ! ?',
  'news.ts 2026-11-17#7.fr: French needs a (no-break) space before ; : ! ?',
  'news.ts 2026-11-17#10.fr: French needs a (no-break) space before ; : ! ?',
  'news.ts 2026-11-16#0.en: quotes of another language',
  'news.ts 2026-11-16#0.de: quotes of another language',
]);
const KNOWN_FALSE_POSITIVE_PATTERNS = [
  /^shared\/i18n\/messages\/call\.ts call\.[a-z]+\.(?:notesPlaceholder|homeworkPlaceholder): same as English \(untranslated\?\)$/,
  /^shared\/i18n\/messages\/exercises\.ts exercises\.[a-z]+\.groupOption: same as English \(untranslated\?\)$/,
  /^shared\/i18n\/messages\/homework\.ts homework\.[a-z]+\.reportWriting: same as English \(untranslated\?\)$/,
  /^shared\/i18n\/messages\/exercises\.ts exercises\.[a-z]+\.fromWord: leading or trailing space$/,
  /^shared\/i18n\/messages\/pages\.ts pages\.[a-z]+\.ofTotal: leading or trailing space$/,
];

const only = process.argv.includes('--only')
  ? process.argv[process.argv.indexOf('--only') + 1]
  : '';
const findings: string[] = [];

const report = (where: string, problem: string, text = '') => {
  const key = `${where}: ${problem}`;

  if (
    KNOWN_FALSE_POSITIVES.has(key) ||
    KNOWN_FALSE_POSITIVE_PATTERNS.some((pattern) => pattern.test(key))
  ) {
    return;
  }

  findings.push(`${key}${text ? `  ⟨${text.slice(0, 110)}⟩` : ''}`);
};

const placeholders = (text: string) =>
  [...text.matchAll(/\{([\p{L}\p{N}_]+)\}/gu)]
    .map((match) => match[1])
    .sort()
    .join(',');
const tags = (text: string) =>
  [...text.matchAll(/<\/?(\w+)\/?>/g)]
    .map((match) => match[0])
    .sort()
    .join(',');
const forms = (message: Message): string[] =>
  typeof message === 'string' ? [message] : Object.values(message);

function checkText(where: string, language: string, text: string) {
  if (/"/.test(text)) {
    report(where, 'straight " quote', text);
  }

  if (/\p{L}'\p{L}|\s'|'\s|^'|'$/u.test(text)) {
    report(where, "straight ' apostrophe or quote", text);
  }

  if (/\.\.\./.test(text)) {
    report(where, '"..." instead of "…"', text);
  }

  if (WRONG_QUOTES[language]?.test(text)) {
    report(where, `quotes of another language`, text);
  }

  if (/ {2,}/.test(text)) {
    report(where, 'double space', text);
  }

  if (/^\s|\s$/.test(text)) {
    report(where, 'leading or trailing space', text);
  }

  if (/ [,.;:!?)](?!\S*\})/.test(text) && language !== 'fr') {
    report(where, 'space before punctuation', text);
  }

  if (language === 'fr' && /\p{L}[;:!?](\s|$)/u.test(text)) {
    report(where, 'French needs a (no-break) space before ; : ! ?', text);
  }

  // German relative clauses repeat articles ("die die App liest"), and French reflexives repeat
  // plural subject pronouns ("nous nous levons", "vous vous entraînez").
  const repeated = /(?<![\p{L}\p{N}])(\p{L}+) \1(?![\p{L}\p{N}])/iu.exec(text)?.[1];
  const allowedRepeat =
    (language === 'de' && /^(die|der|das|den|dem)$/i.test(repeated ?? '')) ||
    (language === 'fr' && /^(nous|vous)$/i.test(repeated ?? ''));

  if (repeated && !allowedRepeat) {
    report(where, `repeated word “${repeated}”`, text);
  }
}

function checkDictionary(file: string, name: string, dictionary: Dictionary) {
  const english = dictionary.en ?? {};

  for (const [key, englishMessage] of Object.entries(english)) {
    const englishForms = forms(englishMessage);
    const englishPlaceholders = new Set(englishForms.map(placeholders));
    const englishTags = new Set(englishForms.map(tags));

    for (const language of LANGUAGES) {
      const where = `${file} ${name}.${language}.${key}`;
      const message = dictionary[language]?.[key];

      if (message === undefined) {
        report(where, 'missing');
        continue;
      }

      if (typeof message !== 'string') {
        const missing = PLURAL_FORMS[language]?.filter((form) => !(form in message)) ?? [];

        if (missing.length) {
          report(where, `plural forms missing: ${missing.join(', ')}`);
        }
      } else if (typeof englishMessage !== 'string' && /\{count\}/.test(englishForms[0] ?? '')) {
        report(where, 'English has plural forms, this language a single text', message);
      }

      for (const text of forms(message)) {
        // a form like ru "one" may write the number as a word ("один"), so compare the union
        const own = placeholders(text);

        if (
          !englishPlaceholders.has(own) &&
          ![...englishPlaceholders].some((set) => set.includes(own))
        ) {
          report(where, `placeholders {${own}} ≠ English {${[...englishPlaceholders][0]}}`, text);
        }

        if (!englishTags.has(tags(text))) {
          report(where, `tags differ from English`, text);
        }

        checkText(where, language, text);

        if (
          language !== 'en' &&
          text.length >= MIN_UNTRANSLATED_LENGTH &&
          englishForms.includes(text) &&
          !SAME_EVERYWHERE.test(text)
        ) {
          report(where, 'same as English (untranslated?)', text);
        }
      }
    }
  }
}

const files = readdirSync(join(ROOT, 'src'), { recursive: true, encoding: 'utf8' }).filter((file) =>
  TEXT_FILE.test(file)
);

for (const file of files) {
  if (only && !file.includes(only)) {
    continue;
  }

  const module: unknown = await import(pathToFileURL(join(ROOT, 'src', file)).href);

  if (!isObject(module)) {
    throw new Error(`Invalid message module in ${file}`);
  }

  for (const [name, value] of Object.entries(module)) {
    if (!isObject(value) || !('en' in value)) {
      continue;
    }

    if (!isDictionary(value)) {
      report(`${file} ${name}`, 'invalid dictionary');
      continue;
    }

    checkDictionary(file, name, value);
  }
}

if (!only || only.includes('news')) {
  const { NEWS } = await import('@/pages/news/model/news');
  let previous = '9999-99-99';

  for (const day of NEWS) {
    if (day.date >= previous) {
      report(`news.ts ${day.date}`, `not newest first (after ${previous})`);
    }

    previous = day.date;
    day.items.forEach((item, index) => {
      for (const language of LANGUAGES) {
        const text = item.text[language];
        const where = `news.ts ${day.date}#${index}.${language}`;

        if (!text) {
          report(where, 'missing');
        } else {
          checkText(where, language, text);

          if (language !== 'en' && text === item.text.en) {
            report(where, 'same as English', text);
          }
        }
      }
    });
  }
}

process.stdout.write(findings.join('\n') + `\n${findings.length} findings\n`);
process.exitCode = findings.length ? 1 : 0;
