/* eslint-disable @typescript-eslint/naming-convention */
/* eslint-disable import-x/no-extraneous-dependencies */

import nimec from '@nimec/eslint-config';

import * as typescriptParser from '@typescript-eslint/parser';
import vueParser from 'vue-eslint-parser';
// eslint-disable-next-line import-x/no-named-as-default, import-x/extensions
import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt(
  ...nimec.configs.typescript,
  {
    ignores: ['node_modules', '.nuxt', 'dist'],
  },
  {
    files: ['**/*.{js,cjs,mjs,ts}'],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'module',
      parserOptions: {
        project: './tsconfig.json',
      },
    },
  },
  {
    files: ['**/*.vue'],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'module',
      parser: vueParser,
      parserOptions: {
        parser: typescriptParser,
        project: './tsconfig.json',
      },
    },
  },
  {
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  }
);
