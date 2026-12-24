import { dirname, resolve } from 'node:path';

import ts from 'typescript';

import { parseSource, sourceFiles, tokensOf, tokenText } from './sourceFiles.mjs';

const AI_HANDLERS = new Set(['api/analyze.ts', 'api/gaps.ts', 'api/paper.ts', 'api/text.ts']);
const HTTP_MODULE = resolve('api/_lib/http.js');

const report = (node, message) => {
  const source = node.getSourceFile();
  const { line } = source.getLineAndCharacterOfPosition(node.getStart());
  console.error(`${source.fileName}:${line + 1} ${message}`);
  process.exitCode = 1;
};

// Compare complete statements or conditions, ignoring comments, whitespace and quote style.
const syntax = (node) => tokensOf(node).map(tokenText).join(' ');

const matches = (node, example) =>
  Boolean(node && syntax(node) === syntax(parseSource('example.ts', example)));

const findFunction = (source, name) => {
  for (const statement of source.statements) {
    if (ts.isFunctionDeclaration(statement) && statement.name?.text === name) {
      return statement;
    }

    if (ts.isVariableStatement(statement)) {
      const declaration = statement.declarationList.declarations.find(
        (item) => item.name.getText() === name
      );

      if (declaration) {
        return declaration.initializer;
      }
    }
  }
};

const defaultHandler = (source) => {
  const direct = source.statements.find(
    (node) =>
      ts.isFunctionDeclaration(node) &&
      node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.DefaultKeyword)
  );
  const exported = source.statements.find(ts.isExportAssignment)?.expression;

  if (exported && ts.isIdentifier(exported)) {
    return findFunction(source, exported.text);
  }

  return direct ?? exported;
};

const importsFromHttp = (source) => {
  const names = new Set();

  for (const statement of source.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      statement.importClause?.isTypeOnly ||
      resolve(dirname(source.fileName), statement.moduleSpecifier.text) !== HTTP_MODULE
    ) {
      continue;
    }

    for (const binding of statement.importClause?.namedBindings?.elements ?? []) {
      if (!binding.propertyName && !binding.isTypeOnly) {
        names.add(binding.name.text);
      }
    }
  }

  return names;
};

const branch = (statements, condition) =>
  statements.find((node) => ts.isIfStatement(node) && matches(node.expression, condition))
    ?.thenStatement.statements;

const checkSharedGuard = () => {
  const source = parseSource('api/_lib/http.ts');
  const helper = findFunction(source, 'checkPost');
  const guard = `onlyPost(request, response) &&
    (await checkAccess(request, response)) &&
    checkRateLimit(request, response, bucket, limit)`;

  if (!matches(helper?.body, guard)) {
    report(
      helper ?? source,
      'checkPost must enforce onlyPost, checkAccess and checkRateLimit in order.'
    );
  }

  const secretGuard = findFunction(source, 'checkSecretGuess');
  const secretStatements = secretGuard?.body?.statements ?? [];

  if (
    !matches(
      secretStatements[2],
      `if (hasGuess && (await isBlocked(request, bucket, limit))) { return 'limited'; }`
    ) ||
    !matches(secretStatements[3], `if (matches()) { return 'ok'; }`)
  ) {
    report(
      secretGuard ?? source,
      'checkSecretGuess must reject blocked visitors before evaluating the secret.'
    );
  }
};

const checkPost = (statement, file) => {
  const condition = ts.isIfStatement(statement) && statement.expression;
  const negated =
    condition &&
    ts.isPrefixUnaryExpression(condition) &&
    condition.operator === ts.SyntaxKind.ExclamationToken &&
    condition.operand;
  const awaited = negated && ts.isParenthesizedExpression(negated) && negated.expression;
  const call = awaited && ts.isAwaitExpression(awaited) && awaited.expression;
  const bucket = call && ts.isCallExpression(call) && call.arguments[2];

  if (
    !bucket ||
    !ts.isStringLiteral(bucket) ||
    !bucket.text.trim() ||
    !matches(call.expression, 'checkPost') ||
    !matches(call.arguments[0], 'request') ||
    !matches(call.arguments[1], 'response') ||
    !matches(statement.thenStatement, '{ return; }') ||
    statement.elseStatement
  ) {
    report(statement, 'Start the try block with an awaited checkPost guard and return on failure.');
  } else if (AI_HANDLERS.has(file) && (bucket.text !== 'ai' || call.arguments.length !== 3)) {
    report(bucket, 'Use the shared ai rate limit without an override for paid AI requests.');
  }
};

const limitedGuard = (name) =>
  `if (${name} === 'limited') {
    return response.status(429).json({ error: 'too_many' });
  }`;

const checkEntry = (file, block, requireHelpers) => {
  const { statements } = block;

  if (file === 'api/doc.ts') {
    requireHelpers('checkAccess', 'checkRateLimit');
    const guard = `if (!(await checkAccess(request, response)) ||
      !(await checkRateLimit(request, response, 'doc', DOC_RATE_LIMIT))) { return; }`;

    if (!matches(statements[0], guard)) {
      report(block, 'Guard document reads with awaited checkAccess and checkRateLimit.');
    }

    return;
  }

  if (file === 'api/health.ts') {
    requireHelpers('checkRateLimit', 'verifyAccess', 'verifyTeacher');

    if (
      !matches(
        statements[0],
        `if (!(await checkRateLimit(request, response, 'health', HEALTH_RATE_LIMIT))) { return; }`
      ) ||
      !matches(statements[1], 'const accessCheck = await verifyAccess(request);') ||
      !matches(statements[2], limitedGuard('accessCheck')) ||
      !matches(statements[3], "const authorized = accessCheck === 'ok';") ||
      !matches(
        statements[4],
        "const teacherCheck = authorized ? await verifyTeacher(request) : 'invalid';"
      ) ||
      !matches(statements[5], limitedGuard('teacherCheck')) ||
      !matches(statements[6], "const teacher = teacherCheck === 'ok';")
    ) {
      report(
        block,
        'Rate-limit health checks and verify access and teacher status before replying.'
      );
    }

    return;
  }

  requireHelpers('checkPost');
  checkPost(statements[0] ?? block, file);

  if (file === 'api/analyze.ts') {
    requireHelpers('checkTeacher');
    const homework = branch(statements, "action === 'homework'");

    if (!matches(homework?.[0], 'if (!(await checkTeacher(request, response))) { return; }')) {
      report(
        homework?.[0] ?? block,
        'Guard homework with an awaited checkTeacher before doing any work.'
      );
    }
  }

  if (file === 'api/call-token.ts') {
    requireHelpers('verifyTeacher');
    const jitsi = branch(statements, "body.kind === 'jitsi'") ?? [];
    const teacher = jitsi.findIndex((node) =>
      matches(node, 'const teacherCheck = await verifyTeacher(request);')
    );

    if (
      teacher < 0 ||
      !matches(jitsi[teacher + 1], limitedGuard('teacherCheck')) ||
      !matches(jitsi[teacher + 2], "const moderator = teacherCheck === 'ok';")
    ) {
      report(
        jitsi[teacher] ?? block,
        'Verify Jitsi moderator status via verifyTeacher and reject rate-limited guesses.'
      );
    }
  }
};

const checkHandler = (source) => {
  const file = source.fileName;
  const handler = defaultHandler(source);

  if (!handler?.body || !ts.isBlock(handler.body)) {
    report(source, 'Expected a default-exported API handler with a block body.');

    return;
  }

  const imports = importsFromHttp(source);

  const requireHelpers = (...names) => {
    for (const name of names) {
      if (!imports.has(name)) {
        report(handler, `Import ${name} from api/_lib/http.js.`);
      }
    }
  };

  requireHelpers('fail');

  const preamble = [...handler.body.statements];
  const guarded = preamble.pop();

  if (file === 'api/health.ts' || file === 'api/doc.ts') {
    const method = `if (request.method !== 'GET') {
      response.setHeader('Allow', 'GET');
      return response.status(405).json({ error: 'method' });
    }`;

    if (!matches(preamble.shift(), method)) {
      report(handler, 'Reject non-GET requests with 405 before handling the request.');
    }

    if (
      (file === 'api/health.ts' || file === 'api/doc.ts') &&
      !matches(preamble.shift(), "response.setHeader('Cache-Control', 'no-store');")
    ) {
      report(handler, 'Disable caching before auth and rate-limit checks.');
    }
  }

  if (
    file === 'api/call-token.ts' &&
    !matches(preamble.shift(), "response.setHeader('Cache-Control', 'no-store');")
  ) {
    report(handler, 'Disable caching for call tokens and signatures.');
  }

  if (preamble.length || !guarded || !ts.isTryStatement(guarded) || guarded.finallyBlock) {
    report(handler, 'Wrap all handler work in a top-level try/catch.');

    return;
  }

  const caught = guarded.catchClause;
  const error = caught?.variableDeclaration?.name;

  if (
    !error ||
    !ts.isIdentifier(error) ||
    !matches(caught.block, `{ return fail(response, ${error.text}); }`)
  ) {
    report(
      caught ?? guarded,
      'End the handler with catch (error) { return fail(response, error); }.'
    );
  }

  checkEntry(file, guarded.tryBlock, requireHelpers);
};

checkSharedGuard();
const files = sourceFiles('api', ['**/_*/**', '**/*.test.*', '**/*.spec.*']);

for (const file of files) {
  checkHandler(parseSource(file));
}

process.stdout.write(`Checked the shared POST guard and ${files.length} API handlers.\n`);
