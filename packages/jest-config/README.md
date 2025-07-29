# @repo/jest-config

Shared Jest configurations for the monorepo.

## Configurations

### Base Config (`@repo/jest-config/base`)

Basic Jest configuration for TypeScript packages and utilities.

### Web Config (`@repo/jest-config/web`)

Jest configuration for Next.js/React web applications with:

- jsdom environment
- React Testing Library setup
- Next.js-specific module mapping
- Web-focused coverage thresholds

### Expo Config (`@repo/jest-config/expo`)

Jest configuration for Expo React Native applications with:

- jest-expo/universal preset for cross-platform testing
- React Native Testing Library setup
- Expo-specific transform patterns
- Mobile-focused coverage thresholds

## Usage

In your `jest.config.js`:

```js
// For web apps
export { default } from '@repo/jest-config/web';

// For Expo apps
export { default } from '@repo/jest-config/expo';

// For utility packages
export { default } from '@repo/jest-config/base';
```

Or extend and customize:

```js
import baseConfig from "@repo/jest-config/web";

export default {
  ...baseConfig,
  // Your customizations
};
```
