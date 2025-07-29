import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';
import { MonoText } from './StyledText';

const meta: Meta<typeof MonoText> = {
  title: 'UI Mobile/StyledText',
  component: MonoText,
  parameters: {
    notes:
      'MonoText component renders text with a monospace font for code display.',
  },
  decorators: [
    Story => (
      <View style={{ padding: 20, backgroundColor: '#f5f5f5' }}>
        <Story />
      </View>
    ),
  ],
  argTypes: {
    children: {
      control: 'text',
      description: 'Text content to display',
    },
    style: {
      control: 'object',
      description: 'Custom styles to apply',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Hello World',
  },
};

export const CodeExample: Story = {
  args: {
    children: 'const greeting = "Hello, World!";',
  },
};

export const MultiLine: Story = {
  args: {
    children: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}`,
  },
};

export const CustomStyle: Story = {
  args: {
    children: 'Styled MonoText',
    style: {
      color: '#007acc',
      fontSize: 18,
      backgroundColor: '#f0f0f0',
      padding: 10,
    },
  },
};
