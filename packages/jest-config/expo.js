/**
 * Jest configuration for Expo React Native applications
 * @type {import('jest').Config}
 */
module.exports = {
  // Use standard jest-expo preset instead of universal to avoid watchPlugins warnings
  preset: "jest-expo",

  // Test file patterns
  testMatch: [
    "<rootDir>/src/**/__tests__/**/*.{ts,tsx,js,jsx}",
    "<rootDir>/src/**/*.(test|spec).{ts,tsx,js,jsx}",
    "<rootDir>/app/**/__tests__/**/*.{ts,tsx,js,jsx}",
    "<rootDir>/app/**/*.(test|spec).{ts,tsx,js,jsx}",
  ],

  // Coverage configuration
  collectCoverageFrom: [
    "src/**/*.{ts,tsx,js,jsx}",
    "app/**/*.{ts,tsx,js,jsx}",
    "!src/**/*.d.ts",
    "!app/**/*.d.ts",
    "!src/**/*.stories.{ts,tsx,js,jsx}",
    "!src/**/__tests__/**",
    "!src/**/__mocks__/**",
    "!app/**/__tests__/**",
    "!app/**/__mocks__/**",
  ],

  // Setup files for React Native testing
  setupFilesAfterEnv: ["@testing-library/react-native/extend-expect"],

  // Module name mapping for React Native
  moduleNameMapper: {
    // Handle CSS imports (they don't exist in RN but might be imported)
    "\\.(css|sass|scss)$": "identity-obj-proxy",
    // Handle asset imports
    "\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$":
      "<rootDir>/__mocks__/fileMock.js",
  },

  // Transform ignore patterns for React Native (updated for better compatibility)
  transformIgnorePatterns: [
    "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg|@testing-library/react-native|@react-native/js-polyfills|escape-string-regexp)",
  ],

  // Test environment
  testEnvironment: "node",

  // Ignore patterns
  testPathIgnorePatterns: [
    "<rootDir>/node_modules/",
    "<rootDir>/.expo/",
    "<rootDir>/ios/",
    "<rootDir>/android/",
  ],

  // Coverage thresholds for mobile apps
  coverageThreshold: {
    global: {
      branches: 65,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },

  // Verbose output
  verbose: false,

  // Clear mocks between tests
  clearMocks: true,
  restoreMocks: true,

  // Disable watch plugins to prevent validation warnings
  watchPlugins: [],
};
