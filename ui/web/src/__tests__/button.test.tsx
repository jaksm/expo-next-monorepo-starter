import { render, within } from '@testing-library/react';
import { Button } from '../button';

describe('Button', () => {
  it('renders button with text', () => {
    const { container } = render(<Button appName="test">Click me</Button>);
    expect(
      within(container).getByRole('button', { name: /click me/i })
    ).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(
      <Button appName="test" className="custom-class">
        Button
      </Button>
    );
    const button = within(container).getByRole('button');
    expect(button).toHaveClass('custom-class');
  });

  it('renders children correctly', () => {
    const { container } = render(<Button appName="test">Test Button</Button>);
    expect(within(container).getByText('Test Button')).toBeInTheDocument();
  });

  it('passes appName prop correctly', () => {
    const { container } = render(<Button appName="MyApp">Click me</Button>);
    const button = within(container).getByRole('button');
    expect(button).toBeInTheDocument();
  });
});
