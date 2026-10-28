import antfu from '@antfu/eslint-config';
import cspell from '@cspell/eslint-plugin';
import withNuxt from './.nuxt/eslint.config.mjs';

const antfuConfig = antfu({
  vue: true,
  stylistic: {
    indent: 2,
    quotes: 'single',
    semi: true,
  },
  ignores: [
    '.nuxt',
    '.turbo',
    '.output',
    'node_modules',
  ],

  rules: {
    'style/brace-style': ['error', '1tbs'],
    'node/prefer-global/process': 'off',
  },
})
// add cspell
  .prepend({
    plugins: {
      '@cspell': cspell,
    },
    rules: {
      '@cspell/spellchecker': 'error',
    },
  });

export default withNuxt(antfuConfig);
