import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';
import angularEslint from '@angular-eslint/eslint-plugin';
import angularHtml from '@angular-eslint/eslint-plugin-template';

export default [
  {
    files: ['**/*.ts'],
    ignores: ['node_modules/**', 'dist/**'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: __dirname,
      },
    },
    plugins: {
      '@angular-eslint': angularEslint,
      prettier: prettierPlugin,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...tseslint.configs.recommendedTypeChecked.rules,
      ...angularEslint.configs.recommended.rules,
      'prettier/prettier': 'error',
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },

  {
    files: ['**/*.html'],
    plugins: {
      '@angular-eslint/template': angularHtml,
    },
    rules: {
      ...angularHtml.configs.recommended.rules,
    },
  },

  prettierConfig,
];
