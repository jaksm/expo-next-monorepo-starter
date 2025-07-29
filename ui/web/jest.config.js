const webConfig = require('@repo/jest-config/web');

module.exports = {
  ...webConfig,

  // Package-specific configuration
  rootDir: '.',
  displayName: 'UI Web',

  // Package-specific setup
  setupFilesAfterEnv: [
    ...webConfig.setupFilesAfterEnv,
    '<rootDir>/src/test-setup.ts',
  ],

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
};
