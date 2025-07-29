const { createMonorepoMetroConfig } = require('@repo/metro-config');
const withStorybook = require('@storybook/react-native/metro/withStorybook');

// Get the base monorepo Metro configuration
const defaultConfig = createMonorepoMetroConfig(__dirname);

module.exports = withStorybook(defaultConfig, {
  enabled: true,
  configPath: './.rnstorybook',
});
