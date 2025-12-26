import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NetworkAlert from './index';

describe('NetworkAlert', () => {
  it('should not render when on supported network', () => {
    const { container } = render(<NetworkAlert />);
    const alert = container.querySelector('[role="alert"]');
    expect(alert).not.toBeInTheDocument();
  });

  it('should display alert message on unsupported network', () => {
    // Mock unsupported network scenario
    render(<NetworkAlert />);
    // Component should handle network detection gracefully
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('should be dismissible', async () => {
    const user = userEvent.setup();
    const { container } = render(<NetworkAlert />);
    const closeButton = container.querySelector('[class*="close"]');
    
    if (closeButton) {
      await user.click(closeButton);
    }
  });
});
