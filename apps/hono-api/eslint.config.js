import antfu from '@antfu/eslint-config';
import cspell from '@cspell/eslint-plugin';

export default antfu({
  stylistic: {
    indent: 2,
    quotes: 'single',
    semi: true,
  },
  ignores: ['dist', 'node_modules', 'drizzle'],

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
