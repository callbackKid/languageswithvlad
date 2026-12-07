import javascript from '@eslint/js';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
// globals has no named export for the browser set, so the whole object is imported
import globals from 'globals';
import typescript from 'typescript-eslint';

import { importSortPlugin } from './build-tools/importSort.mjs';

// The rules below are the checkable part of CODE_STYLE.md; the pre-commit hook runs them.
export default [
  {
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
    },
  },
  javascript.configs.recommended,
  ...typescript.configs.recommended,
  react.configs.flat.recommended,
  // React 17+ needs no `import React` for JSX
  react.configs.flat['jsx-runtime'],
  {
    plugins: { 'react-hooks': reactHooks },
    rules: reactHooks.configs.recommended.rules,
    settings: { react: { version: 'detect' } },
  },
  {
    files: ['src/**/*.tsx'],
    ...jsxA11y.flatConfigs.recommended,
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      // dialogs, quiz questions and drills intentionally move focus with autoFocus (check-a11y/SKILL.md)
      'jsx-a11y/no-autofocus': 'off',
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
    plugins: { 'import-sort': importSortPlugin },
    rules: {
      // imports & exports: grouped automatically, specifiers ordered types -> CONSTANTS -> functions
      'import-sort/imports': 'error',
      'import-sort/exports': 'error',
      // types are imported as types, so they never reach the bundle
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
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
      'no-restricted-syntax': [
        'error',
        {
          selector: 'TSEnumDeclaration',
          message: 'Use a union of string literals (or an as const array) instead of enum.',
        },
        {
          selector:
            "JSXOpeningElement[name.name=/^[a-z]/][name.name!='iframe'] > JSXAttribute[name.name='title']",
          message: 'Use data-tooltip instead of title on HTML elements.',
        },
      ],
      'no-else-return': 'error',
      'no-nested-ternary': 'error',
      'no-var': 'error',
      'object-shorthand': 'error',
      'prefer-const': 'error',
    },
  },
  {
    files: ['src/**/*.{ts,tsx}', 'api/**/*.ts'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/await-thenable': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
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
    },
  },
  {
    files: ['src/pages/**/*Page.tsx'],
    rules: {
      // pages stay thin orchestrators: state in model/, pure logic in lib/, views in focused subcomponents
      'max-lines': ['error', { max: 180, skipBlankLines: true, skipComments: true }],
    },
  },
  {
    // Existing oversized components tracked for gradual SRP extraction — remove each entry as it is split; do not add new files here.
    files: [
      'src/app/App.tsx',
      'src/features/quiz/ui/WordQuiz.tsx',
      'src/pages/call/ui/BoardCanvas.tsx',
      'src/pages/call/ui/LessonMode.tsx',
      'src/pages/level-test/ui/LevelTest.tsx',
      'src/pages/photo/ui/HandwrittenNotes.tsx',
      'src/pages/text/ui/Reader.tsx',
      'src/widgets/discussion/ui/Discuss.tsx',
      'src/widgets/lesson-view/ui/LessonView.tsx',
      'src/widgets/word-list/ui/WordsTab.tsx',
      'src/widgets/word-menu/ui/WordActions.tsx',
    ],
    rules: {
      'max-lines': 'off',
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
