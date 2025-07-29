import type { Meta, StoryObj } from '@storybook/react-native';
import { Text, View } from './Themed';

const TextMeta: Meta<typeof Text> = {
  title: 'UI Mobile/Themed/Text',
  component: Text,
  parameters: {
    notes: 'Themed Text component that adapts to light and dark modes.',
  },
  decorators: [
    Story => (
      <View style={{ padding: 20 }}>
        <Story />
      </View>
    ),
  ],
  argTypes: {
    children: {
      control: 'text',
      description: 'Text content to display',
    },
    lightColor: {
      control: 'color',
      description: 'Color for light theme',
    },
    darkColor: {
      control: 'color',
      description: 'Color for dark theme',
    },
  },
};

export default TextMeta;
type TextStory = StoryObj<typeof TextMeta>;

export const DefaultText: TextStory = {
  args: {
    children: 'This is themed text',
  },
};

export const CustomColorsText: TextStory = {
  args: {
    children: 'Custom themed text',
    lightColor: '#007acc',
    darkColor: '#66d9ef',
  },
};

export const LargeText: TextStory = {
  args: {
    children: 'Large themed text',
    style: { fontSize: 24, fontWeight: 'bold' },
  },
};

// View Stories - using Meta directly in type definition
type ViewStory = StoryObj<Meta<typeof View>>;

export const DefaultView: ViewStory = {
  parameters: {
    notes:
      'Themed View component that adapts background color to light and dark modes.',
  },
  render: args => (
    <View {...args} style={{ padding: 20, minHeight: 100 }}>
      <Text>Content inside themed view</Text>
    </View>
  ),
};

export const CustomColorsView: ViewStory = {
  args: {
    lightColor: '#e8f4fd',
    darkColor: '#1e3a5f',
  },
  render: args => (
    <View {...args} style={{ padding: 20, minHeight: 100, borderRadius: 8 }}>
      <Text>Themed view with custom colors</Text>
    </View>
  ),
};

export const CardExample: ViewStory = {
  args: {
    lightColor: '#ffffff',
    darkColor: '#2d2d2d',
  },
  render: args => (
    <View
      {...args}
      style={{
        padding: 20,
        margin: 10,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>
        Card Title
      </Text>
      <Text>
        This is an example of a card-like component using the themed View.
      </Text>
    </View>
  ),
};
