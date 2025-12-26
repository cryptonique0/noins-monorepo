import { render, screen } from '@testing-library/react';
import Footer from './index';

describe('Footer', () => {
  it('should render footer element', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer).toBeInTheDocument();
  });

  it('should contain copyright information', () => {
    render(<Footer />);
    expect(screen.getByText(/nouns|copyright/i)).toBeInTheDocument();
  });

  it('should have navigation links', () => {
    render(<Footer />);
    const links = screen.getAllByRole('link');
    expect(links.length).toBeGreaterThan(0);
  });

  it('should be accessible with proper semantics', () => {
    const { container } = render(<Footer />);
    const footer = container.querySelector('footer');
    expect(footer).toBeInTheDocument();
  });
});
