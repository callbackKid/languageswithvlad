/* Local ESLint plugin for blank lines between statements:
   - blank line between React hook statements and non-hook statements
   - blank line before and after block-like statements (if, for, while, switch, try, block functions)
   - blank line before return when preceded by another statement */

const HOOK_NAME = /^use(?:[A-Z]|$)/;

const SKIPPED_CHILD_TYPES = new Set([
  'ArrowFunctionExpression',
  'ClassDeclaration',
  'ClassExpression',
  'FunctionDeclaration',
  'FunctionExpression',
]);

const isHookCall = (node) => {
  if (node.type !== 'CallExpression') {
    return false;
  }

  const { callee } = node;

  if (callee.type === 'Identifier') {
    return HOOK_NAME.test(callee.name);
  }

  return (
    callee.type === 'MemberExpression' &&
    !callee.computed &&
    callee.object.type === 'Identifier' &&
    callee.object.name === 'React' &&
    callee.property.type === 'Identifier' &&
    HOOK_NAME.test(callee.property.name)
  );
};

const containsHookCall = (node, visitorKeys) => {
  if (!node || typeof node !== 'object') {
    return false;
  }

  if (isHookCall(node)) {
    return true;
  }

  if (SKIPPED_CHILD_TYPES.has(node.type) || node.type.startsWith('TS')) {
    return false;
  }

  const keys = visitorKeys[node.type] ?? [];

  for (const key of keys) {
    const child = node[key];

    if (Array.isArray(child)) {
      for (const item of child) {
        if (containsHookCall(item, visitorKeys)) {
          return true;
        }
      }
    } else if (containsHookCall(child, visitorKeys)) {
      return true;
    }
  }

  return false;
};

const isHookStatement = (statement, visitorKeys) => {
  if (statement.type !== 'ExpressionStatement' && statement.type !== 'VariableDeclaration') {
    return false;
  }

  return containsHookCall(statement, visitorKeys);
};

const isBlockLikeStatement = (statement, sourceCode) => {
  if (
    statement.type === 'EmptyStatement' ||
    statement.type === 'ImportDeclaration' ||
    statement.type === 'ExportAllDeclaration'
  ) {
    return false;
  }

  if (statement.type === 'DoWhileStatement' && statement.body.type === 'BlockStatement') {
    return true;
  }

  const lastToken = sourceCode.getLastToken(statement, (token) => token.value !== ';');

  if (!lastToken || lastToken.type !== 'Punctuator' || lastToken.value !== '}') {
    return false;
  }

  const owner = sourceCode.getNodeByRangeIndex(lastToken.range[0]);

  return (
    owner?.type === 'BlockStatement' ||
    owner?.type === 'SwitchStatement' ||
    owner?.type === 'ClassBody'
  );
};

const needsBlankLine = (previous, next, sourceCode, visitorKeys) => {
  if (next.type === 'ReturnStatement') {
    return 'beforeReturn';
  }

  if (isBlockLikeStatement(previous, sourceCode) || isBlockLikeStatement(next, sourceCode)) {
    return 'aroundBlock';
  }

  if (isHookStatement(previous, visitorKeys) !== isHookStatement(next, visitorKeys)) {
    return 'aroundHooks';
  }

  return null;
};

const checkList = (statements, context, sourceCode, visitorKeys) => {
  const realStatements = statements.filter((statement) => statement.type !== 'EmptyStatement');

  for (let index = 1; index < realStatements.length; index += 1) {
    const previous = realStatements[index - 1];
    const next = realStatements[index];
    const messageId = needsBlankLine(previous, next, sourceCode, visitorKeys);

    if (!messageId) {
      continue;
    }

    const previousToken = sourceCode.getLastToken(previous);
    const nextToken = sourceCode.getFirstToken(next);

    if (!previousToken || !nextToken) {
      continue;
    }

    const between = sourceCode.getTokensBetween(previousToken, nextToken, {
      includeComments: true,
    });
    const chain = [previousToken, ...between, nextToken];
    const hasBlankLine = chain.some(
      (token, position) =>
        position > 0 && token.loc.start.line - chain[position - 1].loc.end.line >= 2
    );

    if (hasBlankLine) {
      continue;
    }

    let insertAfter = previousToken;

    for (const token of between) {
      if (token.loc.start.line === previousToken.loc.end.line) {
        insertAfter = token;
      } else {
        break;
      }
    }

    const padding = insertAfter.loc.end.line === nextToken.loc.start.line ? '\n\n' : '\n';

    context.report({
      node: next,
      messageId,
      fix: (fixer) => fixer.insertTextAfter(insertAfter, padding),
    });
  }
};

const paddingRule = {
  meta: {
    type: 'layout',
    fixable: 'whitespace',
    schema: [],
    messages: {
      aroundHooks: 'Add a blank line between hook calls and other statements.',
      aroundBlock: 'Add a blank line before and after block statements.',
      beforeReturn: 'Add a blank line before return.',
    },
  },
  create: (context) => {
    const { sourceCode } = context;
    const { visitorKeys } = sourceCode;
    const check = (statements) => checkList(statements, context, sourceCode, visitorKeys);

    return {
      Program: (node) => check(node.body),
      BlockStatement: (node) => check(node.body),
      SwitchCase: (node) => check(node.consequent),
      StaticBlock: (node) => check(node.body),
    };
  },
};

export const statementPaddingPlugin = {
  rules: {
    padding: paddingRule,
  },
};
