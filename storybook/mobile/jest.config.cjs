const expoConfig = require('@repo/jest-config/expo');

module.exports = {
  ...expoConfig,

  // Expo app specific configuration
  rootDir: '.',

  // Skip tests for Storybook - no test files expected
  testMatch: ['<rootDir>/src/**/__tests__/**/*.{ts,tsx,js,jsx}'],
  testPathIgnorePatterns: [
    '<rootDir>/.expo/',
    '<rootDir>/ios/',
    '<rootDir>/android/',
    '<rootDir>/node_modules/',
    '<rootDir>/.rnstorybook/',
    '<rootDir>/index.js',
    '<rootDir>/eslint.config.js',
    '<rootDir>/metro.config.cjs',
    '<rootDir>/jest.config.cjs',
    '<rootDir>/babel.config.cjs',
  ],
  passWithNoTests: true,

  // Additional module name mapping for this app
  moduleNameMapper: {
    ...expoConfig.moduleNameMapper,
    '^@/(.*)$': '<rootDir>/src/$1',
    '^~/(.*)$': '<rootDir>/$1',
  },

  // Override watchPlugins to remove warnings
  watchPlugins: [],
};
