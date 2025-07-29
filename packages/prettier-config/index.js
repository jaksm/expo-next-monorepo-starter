/**
 * Centralized Prettier configuration for the monorepo
 * @type {import("prettier").Config}
 */
export default {
  // Core formatting
  printWidth: 80,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: true,
  quoteProps: "as-needed",
  trailingComma: "es5",
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: "avoid",

  // Language-specific overrides
  overrides: [
    {
      files: "*.json",
      options: {
        printWidth: 200,
      },
    },
    {
      files: "*.md",
      options: {
        printWidth: 100,
        proseWrap: "always",
      },
    },
    {
      files: ["*.ts", "*.tsx", "*.js", "*.jsx"],
      options: {
        parser: "typescript",
      },
    },
  ],
};
