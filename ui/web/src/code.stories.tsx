import type { Meta, StoryObj } from '@storybook/react';
import { Code } from './code';

const meta: Meta<typeof Code> = {
  title: 'UI/Code',
  component: Code,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A simple code component for displaying inline code snippets with customizable styling.',
      },
    },
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'The code content to display',
    },
    className: {
      control: 'text',
      description: 'CSS classes to apply to the code element',
    },
  },
  args: {
    children: 'console.log("Hello, World!");',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const JavaScriptCode: Story = {
  args: {
    children: 'const greeting = "Hello, Storybook!";',
    className: 'bg-gray-100 text-gray-800 px-2 py-1 rounded font-mono text-sm',
  },
};

export const TypeScriptCode: Story = {
  args: {
    children: 'interface User { name: string; age: number; }',
    className:
      'bg-blue-50 text-blue-800 px-2 py-1 rounded font-mono text-sm border border-blue-200',
  },
};

export const CSSCode: Story = {
  args: {
    children: '.container { display: flex; justify-content: center; }',
    className:
      'bg-green-50 text-green-800 px-2 py-1 rounded font-mono text-sm border border-green-200',
  },
};

export const TerminalCommand: Story = {
  args: {
    children: 'npm install @storybook/nextjs',
    className: 'bg-black text-green-400 px-3 py-2 rounded font-mono text-sm',
  },
};

export const InlineCode: Story = {
  args: {
    children: 'useState',
    className: 'bg-gray-200 text-gray-900 px-1 rounded font-mono text-xs',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Example of inline code styling, useful within paragraphs of text.',
      },
    },
  },
};

export const LargeCodeBlock: Story = {
  args: {
    children: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}`,
    className:
      'bg-gray-900 text-gray-100 px-4 py-3 rounded-lg font-mono text-sm whitespace-pre-wrap block',
  },
};

export const ErrorCode: Story = {
  args: {
    children: 'TypeError: Cannot read property of undefined',
    className:
      'bg-red-50 text-red-800 px-2 py-1 rounded font-mono text-sm border border-red-200',
  },
};
