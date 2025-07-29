import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { ExternalLink } from './ExternalLink';
import { Text } from './Themed';

const meta: Meta<typeof ExternalLink> = {
  title: 'UI Mobile/ExternalLink',
  component: ExternalLink,
  parameters: {
    notes:
      'ExternalLink component opens URLs in an in-app browser on native platforms and in a new tab on web.',
  },
  decorators: [
    Story => (
      <View style={{ padding: 20 }}>
        <Story />
      </View>
    ),
  ],
  argTypes: {
    href: {
      control: 'text',
      description: 'URL to open',
    },
    children: {
      control: 'text',
      description: 'Link text or content',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    href: 'https://expo.dev',
    children: 'Visit Expo',
  },
};

export const DocumentationLink: Story = {
  args: {
    href: 'https://docs.expo.dev',
    children: 'Expo Documentation',
  },
};

export const WithStyledText: Story = {
  args: {
    href: 'https://reactnative.dev',
  },
  render: args => (
    <ExternalLink {...args}>
      <Text style={{ color: '#007acc', textDecorationLine: 'underline' }}>
        React Native Docs
      </Text>
    </ExternalLink>
  ),
};

export const GitHubLink: Story = {
  args: {
    href: 'https://github.com/storybookjs/react-native',
  },
  render: args => (
    <ExternalLink {...args}>
      <Text
        style={{
          color: '#24292e',
          fontWeight: '600',
          textDecorationLine: 'underline',
        }}
      >
        📓 Storybook for React Native
      </Text>
    </ExternalLink>
  ),
};

export const CustomStyling: Story = {
  args: {
    href: 'https://storybook.js.org',
    style: {
      backgroundColor: '#ff4785',
      padding: 12,
      borderRadius: 8,
    },
  },
  render: args => (
    <ExternalLink {...args}>
      <Text style={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }}>
        Storybook Official Site
      </Text>
    </ExternalLink>
  ),
};
