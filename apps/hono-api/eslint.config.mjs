import nimec from '@nimec/eslint-config';

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...nimec.configs.typescript,
  {
    ignores: ['node_modules', 'dist'],
  },
  {
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      parserOptions: {
        project: './tsconfig.lint.json',
      },
    },
  },
  {
    rules: {
      // Custom rule overrides
    },
  },
];
