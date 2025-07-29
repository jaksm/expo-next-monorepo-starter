const baseConfig = require("./base.js");

/**
 * Jest configuration for web applications (Next.js, React)
 * @type {import('jest').Config}
 */
module.exports = {
  ...baseConfig,

  // Web-specific environment
  testEnvironment: "jsdom",

  // Setup files for web testing
  setupFilesAfterEnv: [
    ...baseConfig.setupFilesAfterEnv,
    "@testing-library/jest-dom",
  ],

  // Web-specific module name mapping
  moduleNameMapper: {
    ...baseConfig.moduleNameMapper,
    // Handle Next.js specific imports
    "^@/(.*)$": "<rootDir>/src/$1",
    // Handle absolute imports
    "^~/(.*)$": "<rootDir>/$1",
  },

  // Web-specific transform patterns
  transformIgnorePatterns: [
    "node_modules/(?!(.*\\.mjs$|@testing-library|@babel/runtime|next))",
  ],

  // Test environment options for jsdom
  testEnvironmentOptions: {
    url: "http://localhost:3000",
  },

  // Coverage thresholds for web apps
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
};
