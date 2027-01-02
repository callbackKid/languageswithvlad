import { readFileSync } from 'node:fs';

import ts from 'typescript';

export const UI_LANGUAGES = ['en', 'ru', 'fr', 'de', 'es', 'pt', 'it'] as const;
export type UiLanguage = (typeof UI_LANGUAGES)[number];

export type MessageDictionary = Record<string, string | Record<string, string>>;

export const isUiLanguage = (value: string): value is UiLanguage =>
  UI_LANGUAGES.some((language) => language === value);

export const propertyName = (property: ts.PropertyAssignment) => {
  const { name } = property;

  if (ts.isIdentifier(name) || ts.isStringLiteral(name)) {
    return name.text;
  }

  throw new Error('Interface catalog keys must be literal names.');
};

export const entriesOf = (object: ts.ObjectLiteralExpression) =>
  object.properties.map((property) => {
    if (!ts.isPropertyAssignment(property)) {
      throw new Error('Interface catalogs must use explicit properties.');
    }

    return [propertyName(property), property.initializer] as const;
  });

export const textOf = (node: ts.Expression) => {
  if (ts.isStringLiteralLike(node)) {
    return node.text;
  }

  throw new Error('Interface catalog text must be a string literal.');
};

export const readDictionary = (node: ts.Expression): MessageDictionary => {
  if (!ts.isObjectLiteralExpression(node)) {
    throw new Error('Expected an interface dictionary.');
  }

  return Object.fromEntries(
    entriesOf(node).map(([key, value]) => [
      key,
      ts.isObjectLiteralExpression(value)
        ? Object.fromEntries(entriesOf(value).map(([form, text]) => [form, textOf(text)]))
        : textOf(value),
    ])
  );
};

// Reads a defineMessages(...) export directly from a TS source file into per-language dictionaries.
export const readDefineMessages = (
  filePath: string,
  exportName: string
): Map<UiLanguage, MessageDictionary> => {
  const code = readFileSync(filePath, 'utf8');
  const source = ts.createSourceFile(filePath, code, ts.ScriptTarget.Latest, true);

  for (const statement of source.statements) {
    if (!ts.isVariableStatement(statement)) {
      continue;
    }

    for (const declaration of statement.declarationList.declarations) {
      const { name, initializer } = declaration;

      if (
        !ts.isIdentifier(name) ||
        name.text !== exportName ||
        !initializer ||
        !ts.isCallExpression(initializer) ||
        initializer.expression.getText(source) !== 'defineMessages'
      ) {
        continue;
      }

      const argument = initializer.arguments[0];

      if (!argument || !ts.isObjectLiteralExpression(argument)) {
        throw new Error(`Expected inline interface catalogs in ${filePath}.`);
      }

      const dictionaries = new Map(entriesOf(argument));
      const result = new Map<UiLanguage, MessageDictionary>();

      for (const language of UI_LANGUAGES) {
        const dictionary = dictionaries.get(language);

        if (!dictionary) {
          throw new Error(`Missing ${language} in ${filePath}:${exportName}.`);
        }

        result.set(language, readDictionary(dictionary));
      }

      return result;
    }
  }

  throw new Error(`Could not find defineMessages export "${exportName}" in ${filePath}.`);
};
