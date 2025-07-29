import type { StorybookConfig } from '@storybook/react-native';

const main: StorybookConfig = {
  framework: '@storybook/react-native',
  stories: ['../../../ui/mobile/src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [
    '@storybook/addon-ondevice-controls',
    '@storybook/addon-ondevice-actions',
    '@storybook/addon-ondevice-notes',
    '@storybook/addon-docs',
    '@storybook/addon-storysource',
  ],
};

export default main;
