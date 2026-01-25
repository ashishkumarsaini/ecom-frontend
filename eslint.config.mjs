// eslint.config.mjs
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';
import { globalIgnores } from 'eslint/config';

export default [
  // Base JS rules
  js.configs.recommended,

  // TypeScript support
  ...tseslint.configs.recommended,

  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },

    plugins: {
      react
    },

    rules: {
      /* ✅ General Best Practices */
      'no-unused-vars': 'off', // Disable the base rule
      'no-undef': 'error',
      eqeqeq: 'error',
      'no-console': 'error',
      'no-debugger': 'error',
      'no-var': 'error',
      'prefer-const': 'warn',
      'no-shadow': 'warn',

      /* 🎨 Code Style */
      semi: ['error', 'always'],
      quotes: ['error', 'single', { allowTemplateLiterals: true }],
      indent: ['error', 2],
      'arrow-spacing': ['error', { before: true, after: true }],
      'keyword-spacing': ['error', { before: true, after: true }],
      'max-len': ['warn', { code: 130, ignoreComments: true }],

      /* ⚙️ Modern JS */
      'prefer-arrow-callback': 'warn',
      'prefer-template': 'warn',
      'object-shorthand': 'warn',
      'no-duplicate-imports': 'error',
      'prefer-destructuring': 'warn',

      /* 🧠 TypeScript */
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn', // Or 'error'
        {
          argsIgnorePattern: '^_', // Ignore unused arguments starting with underscore
          varsIgnorePattern: '^_', // Ignore unused variables starting with underscore
          caughtErrorsIgnorePattern: '^_', // Ignore unused caught errors starting with underscore
        },
      ],

      /* ⚛️ React */
      'react/react-in-jsx-scope': 'off', // Not needed in React 17+
      'react/prop-types': 'off', // Use TS instead
      'react/self-closing-comp': 'warn',
      'react/jsx-no-duplicate-props': 'error',

      // /* 💅 Prettier integration */
      // 'prettier/prettier': [
      //   'error',
      //   {
      //     semi: true,
      //     singleQuote: true,
      //     trailingComma: 'es5',
      //     printWidth: 100,
      //     tabWidth: 2,
      //     useTabs: false,
      //     bracketSpacing: false,
      //   },
      // ],
    },

    settings: {
      react: {
        version: 'detect',
      },
    },
  },
  globalIgnores([
    'node_modules/*', // ignore its content
    '.next/',
  ]),
];