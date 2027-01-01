import javascript from '@eslint/js';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
// globals has no named export for the browser set, so the whole object is imported
import globals from 'globals';
import typescript from 'typescript-eslint';

import { importSortPlugin } from './build-tools/importSort.mjs';
import { statementPaddingPlugin } from './build-tools/statementPadding.mjs';

const projectFiles = ['src/**/*.{ts,tsx}', 'api/**/*.ts'];
const toolFiles = ['vite.config.ts', 'build-tools/**/*.ts', '.agents/skills/**/*.ts'];
const typedFiles = [...projectFiles, ...toolFiles];

const baseRestrictedSyntax = [
  {
    selector: 'TSEnumDeclaration',
    message: 'Use a union of string literals (or an as const array) instead of enum.',
  },
  {
    selector: 'TSAsExpression[typeAnnotation.type="TSNeverKeyword"]',
    message: 'Narrow the value or fix the receiving type instead of casting as never.',
  },
  {
    selector:
      "JSXOpeningElement[name.name=/^[a-z]/][name.name!='iframe'] > JSXAttribute[name.name='title']",
    message: 'Use data-tooltip instead of title on HTML elements.',
  },
];

const unicodeRegexRestrictedSyntax = [
  {
    selector: 'Literal[regex.pattern=/\\\\[bB]/]',
    message:
      'Use Unicode letter boundaries ((?<!\\p{L}) / (?!\\p{L}) with the u flag) instead of ASCII \\b/\\B.',
  },
  {
    selector: 'Literal[regex.pattern=/\\\\u0300|036[fF]/]',
    message:
      'Use Unicode combining marks (\\p{M} with the u flag) instead of a hardcoded diacritic range.',
  },
  {
    selector: 'Literal[regex.pattern=/[А-Яа-я]-[А-Яа-я]|[à-ÿÀ-ÿ]-[à-ÿÀ-ÿ]/]',
    message:
      'Use Unicode property escapes (\\p{L}, \\p{Script=…} with the u flag) instead of hardcoded letter ranges.',
  },
];

const UI_EMOJI_PATTERN = /[★☆✕▾▸▴⚙☀🌙🔊⏱📅📘📝❓📖🔥✅❌⭐⚠🐞💡💬📄💾🏆☑\u{1F300}-\u{1FAFF}]/u;

const jsxEmojiRestrictedSyntax = [
  {
    selector: `JSXText[value=${UI_EMOJI_PATTERN.toString()}]`,
    message:
      'Use a lucide-react icon (with aria-hidden="true") instead of raw emoji or icon glyphs in JSX.',
  },
  {
    selector: `JSXElement Literal[value=${UI_EMOJI_PATTERN.toString()}]`,
    message:
      'Use a lucide-react icon (with aria-hidden="true") instead of raw emoji or icon glyphs in JSX.',
  },
  {
    selector: `JSXElement TemplateElement[value.raw=${UI_EMOJI_PATTERN.toString()}]`,
    message:
      'Use a lucide-react icon (with aria-hidden="true") instead of raw emoji or icon glyphs in JSX.',
  },
];

// The rules below are the checkable part of CODE_STYLE.md; the pre-commit hook runs them.
export default [
  {
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
    },
  },
  javascript.configs.recommended,
  ...typescript.configs.recommended,
  ...typescript.configs.strictTypeChecked.map((config) => ({ ...config, files: typedFiles })),
  react.configs.flat.recommended,
  // React 17+ needs no `import React` for JSX
  react.configs.flat['jsx-runtime'],
  {
    ...reactHooks.configs.flat['recommended-latest'],
    settings: { react: { version: 'detect' } },
  },
  {
    files: ['src/**/*.tsx'],
    ...jsxA11y.flatConfigs.recommended,
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      // dialogs, quiz questions and drills intentionally move focus with autoFocus (check-a11y/SKILL.md)
      'jsx-a11y/no-autofocus': 'off',
      // a word row's label keeps the word and its translation in one wrapping block, one level deeper
      'jsx-a11y/label-has-associated-control': ['error', { depth: 3 }],
    },
  },
  {
    files: ['src/**/*.{ts,tsx,js}'],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      // localStorage goes only through src/shared/lib/storage.ts (CODE_STYLE.md)
      'no-restricted-globals': [
        'error',
        {
          name: 'localStorage',
          message: 'Use load/save/remove from @/shared/lib/storage instead.',
        },
        {
          name: 'sessionStorage',
          message: 'Use @/shared/lib/storage instead of sessionStorage.',
        },
      ],
      'no-restricted-properties': [
        'error',
        {
          object: 'window',
          property: 'localStorage',
          message: 'Use load/save/remove from @/shared/lib/storage instead.',
        },
        {
          object: 'window',
          property: 'sessionStorage',
          message: 'Use @/shared/lib/storage instead of sessionStorage.',
        },
      ],
    },
  },
  {
    files: ['src/shared/lib/storage.ts'],
    rules: {
      'no-restricted-globals': 'off',
      'no-restricted-properties': 'off',
    },
  },
  {
    files: [
      'api/**/*.{ts,js}',
      'build-tools/**/*.{ts,js,mjs}',
      '*.config.{ts,js}',
      '.prettierrc.js',
    ],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
  {
    files: ['.agents/**/*.{ts,js,mjs}', '.codex/**/*.{ts,js,mjs}'],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
  },
  {
    plugins: { 'import-sort': importSortPlugin, 'statement-padding': statementPaddingPlugin },
    rules: {
      // imports & exports: grouped automatically, specifiers ordered types -> CONSTANTS -> functions
      'import-sort/imports': 'error',
      'import-sort/exports': 'error',
      // blank lines between hooks and other code, around block statements, and before return
      'statement-padding/padding': 'error',
      // types are imported as types, so they never reach the bundle
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      // no `value!`: handle the missing case, or prove it can't happen with a check
      '@typescript-eslint/no-non-null-assertion': 'error',
      // === everywhere; `== null` stays allowed for "null or undefined"
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      // no debug output left behind; the server may log real problems
      'no-console': ['error', { allow: ['error', 'warn'] }],
      // whole-word names; t is the translation function, a/b are the two sides of a pair
      'id-length': ['error', { min: 2, exceptions: ['t', 'a', 'b'], properties: 'never' }],
      // a <button> inside a form submits it unless it says type="button"
      'react/button-has-type': 'error',
      'react/jsx-no-target-blank': [
        'error',
        { enforceDynamicLinks: 'always', allowReferrer: false },
      ],
      'react/no-danger': 'error',
      'react/no-unstable-nested-components': ['error', { allowAsProps: true }],
      'react/self-closing-comp': 'error',
      'react/jsx-no-useless-fragment': ['error', { allowExpressions: true }],
      'no-restricted-syntax': ['error', ...baseRestrictedSyntax],
      'no-eval': 'error',
      'no-new-func': 'error',
      'no-promise-executor-return': 'error',
      'no-else-return': 'error',
      'no-nested-ternary': 'error',
      'no-var': 'error',
      'object-shorthand': 'error',
      'prefer-const': 'error',
    },
  },
  {
    files: projectFiles,
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      'no-restricted-syntax': ['error', ...baseRestrictedSyntax, ...unicodeRegexRestrictedSyntax],
    },
  },
  {
    files: toolFiles,
    languageOptions: {
      parserOptions: { project: './tsconfig.tools.json', tsconfigRootDir: import.meta.dirname },
    },
  },
  {
    files: typedFiles,
    rules: {
      '@typescript-eslint/no-unsafe-type-assertion': 'error',
      '@typescript-eslint/use-unknown-in-catch-callback-variable': 'error',
      '@typescript-eslint/consistent-type-exports': 'error',
      '@typescript-eslint/no-implied-eval': 'error',
      '@typescript-eslint/no-unsafe-unary-minus': 'error',
      '@typescript-eslint/consistent-type-assertions': [
        'error',
        { assertionStyle: 'as', objectLiteralTypeAssertions: 'never' },
      ],
      '@typescript-eslint/no-deprecated': 'error',
      '@typescript-eslint/strict-boolean-expressions': [
        'error',
        { allowNullableString: true, allowNullableBoolean: true, allowNullableNumber: true },
      ],
      '@typescript-eslint/no-confusing-void-expression': [
        'error',
        { ignoreArrowShorthand: true, ignoreVoidOperator: true },
      ],
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        { allowNumber: true, allowNullish: true },
      ],
      '@typescript-eslint/restrict-plus-operands': [
        'error',
        { allowNumberAndString: true, allowNullish: true },
      ],
      // Keep defensive checks for untrusted data and state changed by asynchronous callbacks.
      '@typescript-eslint/no-unnecessary-condition': 'off',
      // Record keys are removed when a learner clears an entry.
      '@typescript-eslint/no-dynamic-delete': 'off',
      '@typescript-eslint/no-misused-promises': [
        'error',
        { checksVoidReturn: { attributes: false } },
      ],
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
    },
  },
  {
    files: ['src/**/*.tsx'],
    rules: {
      // keep UI components focused on a single responsibility (CODE_STYLE.md)
      'max-lines': ['error', { max: 330, skipBlankLines: true, skipComments: true }],
      'no-restricted-syntax': [
        'error',
        ...baseRestrictedSyntax,
        ...unicodeRegexRestrictedSyntax,
        ...jsxEmojiRestrictedSyntax,
      ],
    },
  },
  {
    files: ['src/pages/**/*Page.tsx'],
    rules: {
      // pages stay thin orchestrators: state in model/, pure logic in lib/, views in focused subcomponents
      'max-lines': ['error', { max: 180, skipBlankLines: true, skipComments: true }],
    },
  },
  // last, so Prettier's formatting wins over any stylistic rule above
  eslintPluginPrettierRecommended,
  {
    // re-enabled after eslint-config-prettier (curly: 'all' never conflicts with Prettier)
    rules: {
      curly: ['error', 'all'],
    },
  },
  {
    ignores: ['dist/*', 'build/*', 'node_modules/*', '.vercel/*', '**/*.d.ts'],
  },
];
