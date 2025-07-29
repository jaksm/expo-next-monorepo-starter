const expoConfig = require('@repo/jest-config/expo');

module.exports = {
  ...expoConfig,

  // Expo app specific configuration
  rootDir: '.',

  // Additional module name mapping for this app
  moduleNameMapper: {
    ...expoConfig.moduleNameMapper,
    '^@/(.*)$': '<rootDir>/src/$1',
    '^~/(.*)$': '<rootDir>/$1',
  },

  // Override watchPlugins to remove warnings
  watchPlugins: [],
};
