/**
 * Babel configuration for Expo React Native applications with Storybook
 * Provides consistent JSX transformation settings optimized for Storybook usage
 */
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      [
        "babel-preset-expo",
        {
          jsxImportSource: "react",
          jsxRuntime: "automatic",
        },
      ],
    ],
  };
};
