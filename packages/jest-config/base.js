/**
 * Base Jest configuration for the monorepo
 * @type {import('jest').Config}
 */
module.exports = {
  // Coverage configuration
  collectCoverageFrom: [
    "src/**/*.{ts,tsx,js,jsx}",
    "!src/**/*.d.ts",
    "!src/**/*.stories.{ts,tsx,js,jsx}",
    "!src/**/__tests__/**",
    "!src/**/__mocks__/**",
  ],

  // Test file patterns
  testMatch: [
    "<rootDir>/src/**/__tests__/**/*.{ts,tsx,js,jsx}",
    "<rootDir>/src/**/*.(test|spec).{ts,tsx,js,jsx}",
  ],

  // Module resolution
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json"],

  // Transform configuration
  transform: {
    "^.+\\.(ts|tsx)$": ["ts-jest", { useESM: true }],
  },

  // Module name mapping
  moduleNameMapper: {
    // Handle CSS imports (with CSS modules)
    "\\.module\\.(css|sass|scss)$": "identity-obj-proxy",
    // Handle CSS imports (without CSS modules)
    "\\.(css|sass|scss)$": "identity-obj-proxy",
    // Handle image imports
    "\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$":
      "<rootDir>/__mocks__/fileMock.js",
  },

  // Ignore patterns
  testPathIgnorePatterns: ["<rootDir>/node_modules/", "<rootDir>/dist/"],
  transformIgnorePatterns: [
    "node_modules/(?!(.*\\.mjs$|@testing-library|@babel/runtime))",
  ],

  // Environment
  testEnvironment: "node",

  // Setup files
  setupFilesAfterEnv: [],

  // ESM support
  preset: "ts-jest/presets/default-esm",
  extensionsToTreatAsEsm: [".ts", ".tsx"],

  // Verbose output
  verbose: false,

  // Clear mocks between tests
  clearMocks: true,
  restoreMocks: true,
};
