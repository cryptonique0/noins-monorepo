import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Link from './index';

describe('Link', () => {
  it('should render external link with href', () => {
    render(<Link href="https://example.com">External Link</Link>);
    const link = screen.getByRole('link', { name: /external link/i });
    expect(link).toHaveAttribute('href', 'https://example.com');
  });

  it('should open link in new tab when target="_blank" is set', () => {
    render(
      <Link href="https://example.com" target="_blank">
        External Link
      </Link>
    );
    const link = screen.getByRole('link', { name: /external link/i });
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('should have rel="noopener noreferrer" for security', () => {
    render(
      <Link href="https://example.com" target="_blank">
        External Link
      </Link>
    );
    const link = screen.getByRole('link', { name: /external link/i });
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });

  it('should render with custom classes', () => {
    const { container } = render(
      <Link href="https://example.com" className="custom-class">
        Link
      </Link>
    );
    const link = container.querySelector('a.custom-class');
    expect(link).toBeInTheDocument();
  });

  it('should be keyboard accessible', async () => {
    const user = userEvent.setup();
    render(<Link href="https://example.com">Link</Link>);
    const link = screen.getByRole('link', { name: /link/i });
    
    await user.tab();
    expect(link).toHaveFocus();
  });
});
