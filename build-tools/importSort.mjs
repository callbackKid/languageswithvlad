/* Local ESLint plugin for import and re-export sorting:
   - import groups: side-effect, node:, packages, @/ project aliases, relative
   - named specifiers: types -> UPPER_SNAKE_CASE constants -> functions and other values */

const CONSTANT_NAME = /^[A-Z][A-Z0-9_]*$/;
const COLLATOR = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

const compareText = (first, second) => {
  const insensitive = COLLATOR.compare(first, second);

  if (insensitive !== 0) {
    return insensitive;
  }

  if (first < second) {
    return -1;
  }

  if (first > second) {
    return 1;
  }

  return 0;
};

const parentDepth = (source) => {
  if (source === '..') {
    return 1;
  }

  let depth = 0;
  let rest = source;

  while (rest.startsWith('../')) {
    depth += 1;
    rest = rest.slice(3);
  }

  return depth;
};

const stripRelativePrefix = (source) => {
  if (source === '.' || source === '..') {
    return '';
  }

  return source.replace(/^(?:\.\.\/)+|^\.\//, '');
};

const compareSources = (first, second) => {
  const firstRelative = first.startsWith('.');
  const secondRelative = second.startsWith('.');

  if (firstRelative && secondRelative) {
    const depthDifference = parentDepth(second) - parentDepth(first);

    if (depthDifference !== 0) {
      return depthDifference;
    }

    return compareText(stripRelativePrefix(first), stripRelativePrefix(second));
  }

  return compareText(first, second);
};

const specifierName = (specifier) => {
  const target = specifier.type === 'ImportSpecifier' ? specifier.imported : specifier.local;

  return target.type === 'Identifier' ? target.name : String(target.value);
};

const specifierRank = (node, specifier, name) => {
  if (
    node.importKind === 'type' ||
    node.exportKind === 'type' ||
    specifier.importKind === 'type' ||
    specifier.exportKind === 'type'
  ) {
    return 0;
  }

  if (CONSTANT_NAME.test(name)) {
    return 1;
  }

  return 2;
};

const printWithSortedSpecifiers = (node, sourceCode) => {
  const specifiers =
    node.type === 'ImportDeclaration'
      ? node.specifiers.filter((specifier) => specifier.type === 'ImportSpecifier')
      : (node.specifiers ?? []);

  if (specifiers.length <= 1) {
    return sourceCode.getText(node);
  }

  const openBrace = sourceCode.getTokenBefore(
    specifiers[0],
    (token) => token.type === 'Punctuator' && token.value === '{'
  );
  const closeBrace = sourceCode.getTokenAfter(
    specifiers[specifiers.length - 1],
    (token) => token.type === 'Punctuator' && token.value === '}'
  );

  if (!openBrace || !closeBrace || sourceCode.commentsExistBetween(openBrace, closeBrace)) {
    return sourceCode.getText(node);
  }

  const ranked = specifiers.map((specifier, index) => {
    const name = specifierName(specifier);

    return {
      index,
      name,
      rank: specifierRank(node, specifier, name),
      text: sourceCode.getText(specifier),
    };
  });

  const sorted = [...ranked].sort((first, second) => {
    if (first.rank !== second.rank) {
      return first.rank - second.rank;
    }

    const nameOrder = compareText(first.name, second.name);

    if (nameOrder !== 0) {
      return nameOrder;
    }

    const textOrder = compareText(first.text, second.text);

    return textOrder !== 0 ? textOrder : first.index - second.index;
  });

  const alreadySorted = sorted.every((item, index) => item.index === index);

  if (alreadySorted) {
    return sourceCode.getText(node);
  }

  const fullText = sourceCode.getText();
  const prefix = fullText.slice(node.range[0], openBrace.range[0]);
  const suffix = fullText.slice(closeBrace.range[1], node.range[1]);

  if (openBrace.loc.start.line === closeBrace.loc.end.line) {
    const inner = sorted.map((item) => item.text).join(', ');

    return `${prefix}{ ${inner} }${suffix}`;
  }

  const lines = sourceCode.lines;
  const firstLine = lines[specifiers[0].loc.start.line - 1] ?? '';
  const closingLine = lines[closeBrace.loc.end.line - 1] ?? '';
  const itemIndent = firstLine.match(/^\s*/)?.[0] ?? '  ';
  const closingIndent = closingLine.match(/^\s*/)?.[0] ?? '';
  const tokenBeforeClose = sourceCode.getTokenBefore(closeBrace);
  const trailingComma =
    tokenBeforeClose?.type === 'Punctuator' && tokenBeforeClose.value === ',' ? ',' : '';

  const body = sorted.map((item) => `${itemIndent}${item.text}`).join(',\n');

  return `${prefix}{\n${body}${trailingComma}\n${closingIndent}}${suffix}`;
};

const importGroupOf = (node, sourceCode) => {
  const fromToken = sourceCode.getTokenBefore(node.source);
  const isSideEffect = node.specifiers.length === 0 && fromToken?.value !== 'from';

  if (isSideEffect) {
    return 0;
  }

  const source = String(node.source.value);

  if (source.startsWith('node:')) {
    return 1;
  }

  if (/^@?[a-zA-Z0-9_]/.test(source) && !source.startsWith('@/')) {
    return 2;
  }

  if (!source.startsWith('.')) {
    return 3;
  }

  return 4;
};

const extractChunks = (statements, predicate) => {
  const chunks = [];
  let current = [];

  for (const statement of statements) {
    if (predicate(statement)) {
      current.push(statement);
    } else if (current.length > 0) {
      chunks.push(current);
      current = [];
    }
  }

  if (current.length > 0) {
    chunks.push(current);
  }

  return chunks;
};

const buildChunkItem = (node, index, previousEndLine, sourceCode) => {
  const commentsBefore = sourceCode
    .getCommentsBefore(node)
    .filter((comment) =>
      index === 0
        ? comment.loc.start.line === node.loc.start.line
        : comment.loc.end.line > previousEndLine && comment.loc.start.line <= node.loc.start.line
    );
  const commentsAfter = sourceCode
    .getCommentsAfter(node)
    .filter((comment) => comment.loc.end.line === node.loc.end.line);

  const firstElement = commentsBefore[0] ?? node;
  const lastElement = commentsAfter[commentsAfter.length - 1] ?? node;
  const fullText = sourceCode.getText();
  const beforeText = fullText.slice(firstElement.range[0], node.range[0]);
  const afterText = fullText.slice(node.range[1], lastElement.range[1]);

  return {
    node,
    index,
    start: firstElement.range[0],
    end: lastElement.range[1],
    code: `${beforeText}${printWithSortedSpecifiers(node, sourceCode)}${afterText}`,
    source: node.source ? String(node.source.value) : '',
  };
};

const reportChunk = (context, items, sortedGroups, messageId) => {
  const sourceCode = context.sourceCode;
  const start = items[0].start;
  const end = items[items.length - 1].end;
  const original = sourceCode.getText().slice(start, end);
  const sorted = sortedGroups
    .filter((group) => group.length > 0)
    .map((group) => group.map((item) => item.code).join('\n'))
    .join('\n\n');

  if (original !== sorted) {
    context.report({
      messageId,
      loc: {
        start: sourceCode.getLocFromIndex(start),
        end: sourceCode.getLocFromIndex(end),
      },
      fix: (fixer) => fixer.replaceTextRange([start, end], sorted),
    });
  }
};

const importsRule = {
  meta: {
    type: 'layout',
    fixable: 'code',
    schema: [],
    messages: {
      sort: 'Run autofix to sort imports (groups, then types → CONSTANTS → functions).',
    },
  },
  create: (context) => {
    const sourceCode = context.sourceCode;

    return {
      Program: (program) => {
        const chunks = extractChunks(
          program.body,
          (statement) => statement.type === 'ImportDeclaration'
        );

        for (const chunk of chunks) {
          const items = chunk.map((node, index) => {
            const previousEndLine = index === 0 ? 0 : chunk[index - 1].loc.end.line;

            return {
              ...buildChunkItem(node, index, previousEndLine, sourceCode),
              group: importGroupOf(node, sourceCode),
            };
          });

          const groups = [[], [], [], [], []];

          for (const item of items) {
            groups[item.group].push(item);
          }

          // keep side-effect imports (group 0) in their original order
          for (let groupIndex = 1; groupIndex < groups.length; groupIndex += 1) {
            groups[groupIndex].sort((first, second) => {
              const sourceOrder = compareSources(first.source, second.source);

              if (sourceOrder !== 0) {
                return sourceOrder;
              }

              return first.index - second.index;
            });
          }

          reportChunk(context, items, groups, 'sort');
        }
      },
    };
  },
};

const isReExport = (statement) =>
  (statement.type === 'ExportNamedDeclaration' || statement.type === 'ExportAllDeclaration') &&
  statement.source != null;

const exportsRule = {
  meta: {
    type: 'layout',
    fixable: 'code',
    schema: [],
    messages: {
      sort: 'Run autofix to sort exports (by source, then types → CONSTANTS → functions).',
    },
  },
  create: (context) => {
    const sourceCode = context.sourceCode;

    return {
      Program: (program) => {
        const chunks = extractChunks(program.body, isReExport);

        for (const chunk of chunks) {
          const items = chunk.map((node, index) => {
            const previousEndLine = index === 0 ? 0 : chunk[index - 1].loc.end.line;

            return buildChunkItem(node, index, previousEndLine, sourceCode);
          });
          const sorted = [...items].sort((first, second) => {
            const sourceOrder = compareSources(first.source, second.source);

            if (sourceOrder !== 0) {
              return sourceOrder;
            }

            return first.index - second.index;
          });
          reportChunk(context, items, [sorted], 'sort');
        }

        // also sort specifiers in local `export { ... }` statements without `from`
        for (const statement of program.body) {
          if (
            statement.type === 'ExportNamedDeclaration' &&
            statement.source == null &&
            statement.specifiers.length > 1
          ) {
            const original = sourceCode.getText(statement);
            const sorted = printWithSortedSpecifiers(statement, sourceCode);

            if (original !== sorted) {
              context.report({
                node: statement,
                messageId: 'sort',
                fix: (fixer) => fixer.replaceText(statement, sorted),
              });
            }
          }
        }
      },
    };
  },
};

// ESLint plugin enforcing import/export grouping and types -> CONSTANTS -> functions specifier order.
export const importSortPlugin = {
  rules: {
    imports: importsRule,
    exports: exportsRule,
  },
};
