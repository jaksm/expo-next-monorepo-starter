const webConfig = require('@repo/jest-config/web');

module.exports = {
  ...webConfig,

  // Next.js specific configuration
  moduleNameMapper: {
    ...webConfig.moduleNameMapper,
    // Handle Next.js internals
    '^@/(.*)$': '<rootDir>/src/$1',
    '^~/(.*)$': '<rootDir>/$1',
  },

  // Next.js transform patterns
  transformIgnorePatterns: [
    'node_modules/(?!(.*\\.mjs$|@testing-library|@babel/runtime|next|@next|@repo))',
  ],

  // Custom test environment for Next.js
  testEnvironmentOptions: {
    url: 'http://localhost:3000',
  },
};
