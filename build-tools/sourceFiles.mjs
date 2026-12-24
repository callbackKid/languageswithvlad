import { readFileSync } from 'node:fs';

import ts from 'typescript';

export const sourceFiles = (directory, exclude = []) => {
  const files = ts.sys.readDirectory(
    directory,
    ['.ts', '.tsx', '.js', '.mjs'],
    ['**/*.d.ts', ...exclude]
  );

  if (!files.length) {
    throw new Error(`No source files found in ${directory}/`);
  }

  return files.sort();
};

export const parseSource = (file, code = readFileSync(file, 'utf8')) =>
  ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true);

export const tokenText = (token) =>
  ts.isStringLiteral(token) ? JSON.stringify(token.text) : token.getText();

// Walking the parsed tree keeps template strings, regular expressions and JSX intact.
export const tokensOf = (node) => {
  const tokens = [];

  const visit = (child) => {
    if (ts.isJSDoc(child) || child.kind === ts.SyntaxKind.EndOfFileToken) {
      return;
    }

    if (ts.isToken(child)) {
      if (!ts.isJsxText(child) || !child.containsOnlyTriviaWhiteSpaces) {
        tokens.push(child);
      }

      return;
    }

    child.getChildren().forEach(visit);
  };

  visit(node);

  return tokens;
};
