import { registerRootComponent } from 'expo';

let App;

// Check if Storybook is enabled via environment variable
if (process.env.STORYBOOK_ENABLED === 'true') {
  // Load Storybook
  App = require('./.rnstorybook').default;
} else {
  // Load regular app through Expo Router
  App = require('expo-router/entry');
}

registerRootComponent(App);
