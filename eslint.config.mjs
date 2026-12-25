// @eslint/js is a direct dependency of eslint, always installed at the matching version.
import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import astro from 'eslint-plugin-astro';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  // Dot paths were ignored by default before flat config (.astro, .claude/worktrees, ...).
  globalIgnores(['**/dist', '**/.*', '**/types.generated.d.ts']),
  js.configs.recommended,
  astro.configs['flat/recommended'],
  {
    // .astro files get their globals from the astro config; TypeScript files don't use no-undef.
    files: ['**/*.{js,mjs}'],
    languageOptions: { globals: { URL: 'readonly', console: 'readonly', process: 'readonly' } },
  },
  {
    files: ['**/*.{js,mjs,astro}'],
    rules: {
      'no-mixed-spaces-and-tabs': ['error', 'smart-tabs'],
    },
  },
  {
    files: ['**/*.ts'],
    extends: [tsPlugin.configs['flat/recommended']],
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', destructuredArrayIgnorePattern: '^_' }],
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },
]);
