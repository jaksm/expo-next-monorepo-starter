import type { Preview } from '@storybook/react';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    // Disable Testing Library screen warning
    test: {
      dangerouslyIgnoreUnhandledErrors: true,
      clearMocks: true,
    },
    // Accessibility testing configuration
    a11y: {
      // Check color contrast, keyboard navigation, etc.
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true,
          },
          {
            id: 'focus-order-semantics',
            enabled: true,
          },
        ],
      },
    },
    // Default backgrounds for testing
    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          value: '#ffffff',
        },
        {
          name: 'dark',
          value: '#333333',
        },
        {
          name: 'warm',
          value: '#f5f5dc',
        },
      ],
    },
    // Story source code display
    docs: {
      extractComponentDescription: (
        component: unknown,
        { notes }: { notes?: string | { markdown?: string; text?: string } }
      ) => {
        if (notes) {
          return typeof notes === 'string'
            ? notes
            : notes.markdown || notes.text;
        }
        return null;
      },
    },
  },
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },
};

export default preview;
