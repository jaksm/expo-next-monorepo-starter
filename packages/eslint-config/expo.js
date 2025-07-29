import { config as reactInternalConfig } from "./react-internal.js";
import pluginTestingLibrary from "eslint-plugin-testing-library";
import globals from "globals";

/**
 * A custom ESLint configuration for Expo React Native apps.
 *
 * @type {import("eslint").Linter.Config[]}
 */
export const config = [
  ...reactInternalConfig,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.react,
        ...globals.jest,
        __DEV__: "readonly",
        __dirname: "readonly",
        __filename: "readonly",
        console: "readonly",
        exports: "writable",
        global: "readonly",
        module: "readonly",
        process: "readonly",
        require: "readonly",
      },
    },
  },
  {
    rules: {
      "react/no-unescaped-entities": "off",
    },
  },
  {
    files: ["app/**/*.ts", "app/**/*.tsx"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
  // React Native Testing Library rules for test files
  {
    files: ["**/__tests__/**/*", "**/*.{test,spec}.*"],
    plugins: {
      "testing-library": pluginTestingLibrary,
    },
    rules: {
      ...pluginTestingLibrary.configs["react-native"]?.rules,
      "testing-library/await-async-queries": "error",
      "testing-library/no-await-sync-queries": "error",
      "testing-library/no-debugging-utils": "warn",
    },
  },
  {
    ignores: ["dist/**", ".expo/**", "ios/**", "android/**", "node_modules/**"],
  },
];
