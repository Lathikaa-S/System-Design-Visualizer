import eslint from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist/**'] },
  eslint.configs.recommended,
  {
    files: ['src/**/*.{js,jsx}'],
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: globals.browser, parserOptions: { ecmaFeatures: { jsx: true } } },
    rules: { 'no-unused-vars': ['error', { varsIgnorePattern: '^React$', argsIgnorePattern: '^_' }] },
  },
];
