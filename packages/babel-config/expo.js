/**
 * Babel configuration for Expo React Native applications
 * Provides consistent JSX transformation settings across the monorepo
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
