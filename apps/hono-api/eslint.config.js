import antfu from '@antfu/eslint-config';

export default antfu({
  stylistic: {
    indent: 2,
    quotes: 'single',
    semi: true,
  },
  ignores: ['dist', 'node_modules', 'drizzle'],

  rules: {
    'style/brace-style': ['error', '1tbs'],
  },
});
