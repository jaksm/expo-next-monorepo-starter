const expoConfig = require('@repo/jest-config/expo');

module.exports = {
  ...expoConfig,

  // Package-specific configuration
  rootDir: '.',
  displayName: 'UI Mobile',

  // Focus on src directory for this package
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.{ts,tsx,js,jsx}',
    '<rootDir>/src/**/*.(test|spec).{ts,tsx,js,jsx}',
  ],

  collectCoverageFrom: [
    'src/**/*.{ts,tsx,js,jsx}',
    '!src/**/*.d.ts',
    '!src/**/__tests__/**',
    '!src/**/__mocks__/**',
  ],

  // Override watchPlugins to remove warnings
  watchPlugins: [],
};
