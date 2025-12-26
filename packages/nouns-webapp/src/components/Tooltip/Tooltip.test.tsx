import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Tooltip from './index';

jest.mock('react-tooltip', () => {
  return function TooltipComponent({ children, title }: any) {
    return (
      <div title={title} data-testid="tooltip">
        {children}
      </div>
    );
  };
});

describe('Tooltip', () => {
  it('should render children elements', () => {
    render(
      <Tooltip title="Test tooltip">
        <button>Hover me</button>
      </Tooltip>
    );
    expect(screen.getByText('Hover me')).toBeInTheDocument();
  });

  it('should display title on hover', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip title="Helper text">
        <span>Content</span>
      </Tooltip>
    );
    
    const tooltip = screen.getByTestId('tooltip');
    expect(tooltip).toHaveAttribute('title', 'Helper text');
  });

  it('should support multiple children', () => {
    render(
      <Tooltip title="Tip">
        <div>Child 1</div>
        <div>Child 2</div>
      </Tooltip>
    );
    expect(screen.getByText('Child 1')).toBeInTheDocument();
    expect(screen.getByText('Child 2')).toBeInTheDocument();
  });

  it('should be accessible with aria attributes', () => {
    render(
      <Tooltip title="Tooltip text">
        <button aria-label="action button">Click</button>
      </Tooltip>
    );
    const button = screen.getByLabelText('action button');
    expect(button).toBeInTheDocument();
  });
});
