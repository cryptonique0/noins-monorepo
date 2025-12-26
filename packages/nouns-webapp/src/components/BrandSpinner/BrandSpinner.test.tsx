import { render, screen } from '@testing-library/react';
import BrandSpinner from './index';

describe('BrandSpinner', () => {
  it('should render spinner element', () => {
    render(<BrandSpinner />);
    const spinner = screen.getByRole('status', { hidden: true });
    expect(spinner).toBeInTheDocument();
  });

  it('should have spinner animation class', () => {
    const { container } = render(<BrandSpinner />);
    const spinnerElement = container.querySelector('[class*="spinner"]');
    expect(spinnerElement).toBeInTheDocument();
  });

  it('should be accessible', () => {
    const { container } = render(<BrandSpinner />);
    const spinner = container.querySelector('.spinner-border');
    expect(spinner).toHaveAttribute('role', 'status');
  });

  it('should contain screen reader text', () => {
    render(<BrandSpinner />);
    const srText = screen.getByText(/loading/i, { selector: '.sr-only, .visually-hidden' });
    expect(srText).toBeInTheDocument();
  });
});
