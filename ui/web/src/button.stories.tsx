import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A button component with customizable styling and app-specific alert functionality.',
      },
    },
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'The content to display inside the button',
    },
    className: {
      control: 'text',
      description: 'CSS classes to apply to the button',
    },
    appName: {
      control: 'text',
      description: 'The name of the app to display in the alert',
    },
  },
  args: {
    children: 'Click me',
    appName: 'Storybook',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Primary: Story = {
  args: {
    children: 'Primary Button',
    className:
      'bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded',
    appName: 'Web App',
  },
};

export const Secondary: Story = {
  args: {
    children: 'Secondary Button',
    className:
      'bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded',
    appName: 'Dashboard',
  },
};

export const Large: Story = {
  args: {
    children: 'Large Button',
    className:
      'bg-green-500 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg text-lg',
    appName: 'Mobile App',
  },
};

export const Small: Story = {
  args: {
    children: 'Small',
    className:
      'bg-purple-500 hover:bg-purple-700 text-white font-medium py-1 px-3 rounded text-sm',
    appName: 'Widget',
  },
};

export const WithLongText: Story = {
  args: {
    children: 'This is a button with very long text that might wrap',
    className:
      'bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded max-w-xs',
    appName: 'Test Application',
  },
};
