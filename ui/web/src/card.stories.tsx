import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './card';

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A card component that renders as a link with title and content. Opens links in a new tab with UTM parameters.',
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'The title to display in the card header',
    },
    children: {
      control: 'text',
      description: 'The content to display in the card body',
    },
    href: {
      control: 'text',
      description: 'The URL to navigate to when the card is clicked',
    },
    className: {
      control: 'text',
      description: 'CSS classes to apply to the card',
    },
  },
  args: {
    title: 'Sample Card',
    children: 'This is a sample card with some content.',
    href: 'https://example.com',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Documentation: Story = {
  args: {
    title: 'Documentation',
    children: 'Find in-depth information about Next.js features and API.',
    href: 'https://nextjs.org/docs',
    className:
      'border border-gray-200 rounded-lg p-6 hover:border-gray-300 hover:bg-gray-50 transition-colors',
  },
};

export const Examples: Story = {
  args: {
    title: 'Examples',
    children: 'Explore starter templates for Next.js applications.',
    href: 'https://github.com/vercel/next.js/tree/canary/examples',
    className:
      'border border-blue-200 rounded-lg p-6 hover:border-blue-300 hover:bg-blue-50 transition-colors',
  },
};

export const Deploy: Story = {
  args: {
    title: 'Deploy',
    children:
      'Instantly deploy your Next.js site to a shareable URL with Vercel.',
    href: 'https://vercel.com/new',
    className:
      'border border-green-200 rounded-lg p-6 hover:border-green-300 hover:bg-green-50 transition-colors',
  },
};

export const WithLongContent: Story = {
  args: {
    title: 'Very Long Title That Might Wrap to Multiple Lines',
    children:
      'This card has a very long title and content to demonstrate how the component handles text overflow and wrapping. The content can span multiple lines and should be properly contained within the card boundaries.',
    href: 'https://example.com/long-content',
    className:
      'border border-purple-200 rounded-lg p-6 hover:border-purple-300 hover:bg-purple-50 transition-colors max-w-md',
  },
};

export const MinimalStyling: Story = {
  args: {
    title: 'Minimal Card',
    children: 'A card with minimal styling.',
    href: 'https://example.com/minimal',
    className: 'underline hover:no-underline',
  },
};
