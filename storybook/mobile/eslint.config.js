import { config } from '@repo/eslint-config/expo';

export default [
  ...config,
  // Node.js config for config files
  {
    files: ['*.config.js', '*.config.cjs', 'index.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: {
        module: 'readonly',
        require: 'readonly',
        __dirname: 'readonly',
        __filename: 'readonly',
        process: 'readonly',
      },
    },
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
      'turbo/no-undeclared-env-vars': 'off',
    },
  },
  // Storybook generated files
  {
    files: ['.rnstorybook/**/*'],
    rules: {
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
];
