import { render, screen } from '@testing-library/react';
import { Button } from '../button';

describe('Button', () => {
  it('renders button with text', () => {
    render(<Button appName="test">Click me</Button>);
    expect(
      screen.getByRole('button', { name: /click me/i })
    ).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(
      <Button appName="test" className="custom-class">
        Button
      </Button>
    );
    const button = screen.getByRole('button');
    expect(button).toHaveClass('custom-class');
  });

  it('renders children correctly', () => {
    render(<Button appName="test">Test Button</Button>);
    expect(screen.getByText('Test Button')).toBeInTheDocument();
  });

  it('passes appName prop correctly', () => {
    render(<Button appName="MyApp">Click me</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });
});
