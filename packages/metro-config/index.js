/**
 * Shared Metro configuration for Expo React Native applications in monorepo
 * Handles monorepo structure and React Native web compatibility
 */
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

/**
 * Creates a Metro configuration optimized for monorepo structure
 * @param {string} projectDir - The directory of the specific app/project 
 * @param {object} options - Optional configuration overrides
 * @returns {object} Metro configuration object
 */
function createMonorepoMetroConfig(projectDir, options = {}) {
  // Get the project root (monorepo root)
  const projectRoot = path.resolve(projectDir, '../..');

  const defaultConfig = getDefaultConfig(projectRoot);

  // Configure for monorepo structure
  defaultConfig.projectRoot = projectRoot;
  defaultConfig.watchFolders = [projectRoot];

  // Configure resolver for better module resolution
  defaultConfig.resolver = {
    ...defaultConfig.resolver,
    nodeModulesPaths: [
      path.resolve(projectRoot, 'node_modules'),
      path.resolve(projectDir, 'node_modules'),
    ],
    platforms: ['ios', 'android', 'native', 'web'],
    resolverMainFields: ['react-native', 'browser', 'main'],
    resolveRequest: (context, moduleName, platform) => {
      // Handle React Native internal modules for web
      if (platform === 'web' && moduleName.includes('react-native/Libraries/')) {
        // Try to resolve with react-native-web instead
        const webModuleName = moduleName.replace('react-native/Libraries/', 'react-native-web/dist/exports/');
        try {
          return context.resolveRequest(context, webModuleName, platform);
        } catch {
          // If that fails, return a stub module
          return {
            type: 'sourceFile',
            filePath: require.resolve('react-native-web/dist/exports/Platform/index.js'),
          };
        }
      }
      // Default resolution
      return context.resolveRequest(context, moduleName, platform);
    },
    // Merge any additional resolver options
    ...options.resolver,
  };

  // Merge any additional configuration options
  return {
    ...defaultConfig,
    ...options,
    resolver: defaultConfig.resolver, // Ensure resolver takes precedence
  };
}

module.exports = {
  createMonorepoMetroConfig,
};