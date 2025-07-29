# @repo/prettier-config

Shared Prettier configuration for the monorepo.

## Usage

Install the package and add it to your `package.json`:

```json
{
  "prettier": "@repo/prettier-config"
}
```

Or create a `prettier.config.js` file:

```js
export { default } from "@repo/prettier-config";
```

## Configuration

This configuration provides:

- Consistent formatting across all packages
- TypeScript/React-optimized settings
- Language-specific overrides for JSON and Markdown
- 80-character line length with exceptions for JSON files
