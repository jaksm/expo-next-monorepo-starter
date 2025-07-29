# @repo/babel-config

Shared Babel configurations for the monorepo to ensure consistent JavaScript/TypeScript transformation across all apps and packages.

## Available Configurations

### `@repo/babel-config/expo`

Standard Babel configuration for Expo React Native applications.

```js
// babel.config.js
module.exports = require("@repo/babel-config/expo");
```

### `@repo/babel-config/expo-storybook`

Babel configuration optimized for Expo applications using Storybook.

```js
// babel.config.js
module.exports = require("@repo/babel-config/expo-storybook");
```

## Features

- Consistent JSX transformation settings (`jsxRuntime: 'automatic'`)
- Optimized for React 19 with automatic JSX runtime
- Prevents configuration conflicts between packages and apps
- Centralized dependency management for `babel-preset-expo`

## Usage in Apps

Add `@repo/babel-config` as a dependency in your app's `package.json`:

```json
{
  "dependencies": {
    "@repo/babel-config": "*"
  }
}
```

Then reference the appropriate configuration in your `babel.config.js`:

```js
module.exports = require("@repo/babel-config/expo");
```
