import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import ts from 'typescript';
import { type Plugin } from 'vite';

import {
  type MessageDictionary,
  type UiLanguage,
  UI_LANGUAGES,
  entriesOf,
  isUiLanguage,
  readDefineMessages,
  textOf,
} from './messageAst';

const TUTORIAL_PREFIX = 'virtual:tutorial-messages-';
const NEWS_PREFIX = 'virtual:news-days-';

type LocalizedNewsItem = {
  id: number;
  kind: string;
  text: string;
  audience?: string;
  languages?: string[];
};

type LocalizedNewsDay = {
  date: string;
  items: LocalizedNewsItem[];
};

const readStringExport = (filePath: string, exportName: string): string => {
  const code = readFileSync(filePath, 'utf8');
  const source = ts.createSourceFile(filePath, code, ts.ScriptTarget.Latest, true);

  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) {
      continue;
    }

    for (const declaration of statement.declarationList.declarations) {
      if (
        ts.isIdentifier(declaration.name) &&
        declaration.name.text === exportName &&
        declaration.initializer
      ) {
        return textOf(declaration.initializer);
      }
    }
  }

  throw new Error(`Could not find string export "${exportName}" in ${filePath}.`);
};

const readStringArray = (node: ts.Expression): string[] => {
  if (!ts.isArrayLiteralExpression(node)) {
    throw new Error('Expected a string array literal.');
  }

  return node.elements.map((element) => textOf(element));
};

const readNewsDays = (newsPath: string, seenPath: string): Map<UiLanguage, LocalizedNewsDay[]> => {
  const latestDate = readStringExport(seenPath, 'LATEST_NEWS_DATE');
  const code = readFileSync(newsPath, 'utf8');
  const source = ts.createSourceFile(newsPath, code, ts.ScriptTarget.Latest, true);
  let daysNode: ts.ArrayLiteralExpression | undefined;

  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) {
      continue;
    }

    for (const declaration of statement.declarationList.declarations) {
      if (
        ts.isIdentifier(declaration.name) &&
        declaration.name.text === 'NEWS' &&
        declaration.initializer &&
        ts.isArrayLiteralExpression(declaration.initializer)
      ) {
        daysNode = declaration.initializer;
      }
    }
  }

  if (!daysNode) {
    throw new Error(`Could not find NEWS array in ${newsPath}.`);
  }

  const byLanguage = new Map<UiLanguage, LocalizedNewsDay[]>(
    UI_LANGUAGES.map((language) => [language, []])
  );

  for (const dayElement of daysNode.elements) {
    if (!ts.isObjectLiteralExpression(dayElement)) {
      throw new Error('Each NEWS day must be an object literal.');
    }

    const dayFields = new Map(entriesOf(dayElement));
    const dateNode = dayFields.get('date');
    const itemsNode = dayFields.get('items');

    if (!dateNode || !itemsNode || !ts.isArrayLiteralExpression(itemsNode)) {
      throw new Error('Each NEWS day must have date and items.');
    }

    const date =
      ts.isIdentifier(dateNode) && dateNode.text === 'LATEST_NEWS_DATE'
        ? latestDate
        : textOf(dateNode);

    const localizedItems = new Map<UiLanguage, LocalizedNewsItem[]>(
      UI_LANGUAGES.map((language) => [language, []])
    );

    itemsNode.elements.forEach((itemElement, index) => {
      if (!ts.isObjectLiteralExpression(itemElement)) {
        throw new Error('Each NEWS item must be an object literal.');
      }

      const itemFields = new Map(entriesOf(itemElement));
      const kindNode = itemFields.get('kind');
      const textNode = itemFields.get('text');

      if (!kindNode || !textNode || !ts.isObjectLiteralExpression(textNode)) {
        throw new Error('Each NEWS item must have kind and text.');
      }

      const kind = textOf(kindNode);
      const audienceNode = itemFields.get('audience');
      const languagesNode = itemFields.get('languages');
      const audience = audienceNode ? textOf(audienceNode) : undefined;
      const languages = languagesNode ? readStringArray(languagesNode) : undefined;
      const textFields = new Map(entriesOf(textNode));

      for (const language of UI_LANGUAGES) {
        const translated = textFields.get(language);

        if (!translated) {
          throw new Error(`Missing ${language} translation in NEWS ${date}#${index}.`);
        }

        localizedItems.get(language)?.push({
          id: index,
          kind,
          text: textOf(translated),
          ...(audience ? { audience } : {}),
          ...(languages ? { languages } : {}),
        });
      }
    });

    for (const language of UI_LANGUAGES) {
      byLanguage.get(language)?.push({ date, items: localizedItems.get(language) ?? [] });
    }
  }

  return byLanguage;
};

/** Emits per-language lazy chunks for the large News and Tutorial pages so opening either route
    downloads only the active UI language instead of all seven at once. */
export const deferredLocaleChunks = (): Plugin => {
  let tutorialPath = '';
  let newsPath = '';
  let seenPath = '';
  let tutorialCache: Map<UiLanguage, MessageDictionary> | null = null;
  let newsCache: Map<UiLanguage, LocalizedNewsDay[]> | null = null;

  return {
    name: 'deferred-locale-chunks',
    enforce: 'pre',
    configResolved(config) {
      tutorialPath = resolve(config.root, 'src/pages/tutorial/i18n/tutorial.ts');
      newsPath = resolve(config.root, 'src/pages/news/model/news.ts');
      seenPath = resolve(config.root, 'src/entities/news/model/seen.ts');
      tutorialCache = null;
      newsCache = null;
    },
    watchChange(id) {
      if (id === tutorialPath) {
        tutorialCache = null;
      }

      if (id === newsPath || id === seenPath) {
        newsCache = null;
      }
    },
    resolveId(id) {
      if (id.startsWith(TUTORIAL_PREFIX) || id.startsWith(NEWS_PREFIX)) {
        return '\0' + id;
      }

      return null;
    },
    load(id) {
      if (id.startsWith('\0' + TUTORIAL_PREFIX)) {
        const language = id.slice(1 + TUTORIAL_PREFIX.length);

        if (!isUiLanguage(language)) {
          throw new Error(`Unknown tutorial locale: ${language}`);
        }

        this.addWatchFile(tutorialPath);
        tutorialCache ??= readDefineMessages(tutorialPath, 'tutorial');

        return `export default ${JSON.stringify(tutorialCache.get(language) ?? {})};`;
      }

      if (id.startsWith('\0' + NEWS_PREFIX)) {
        const language = id.slice(1 + NEWS_PREFIX.length);

        if (!isUiLanguage(language)) {
          throw new Error(`Unknown news locale: ${language}`);
        }

        this.addWatchFile(newsPath);
        this.addWatchFile(seenPath);
        newsCache ??= readNewsDays(newsPath, seenPath);

        return `export default ${JSON.stringify(newsCache.get(language) ?? [])};`;
      }

      return null;
    },
  };
};
