import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NavBarButton from './index';

describe('NavBarButton', () => {
  it('should render button', () => {
    render(<NavBarButton>Click me</NavBarButton>);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();
  });

  it('should handle click events', async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();
    render(<NavBarButton onClick={handleClick}>Click</NavBarButton>);

    const button = screen.getByRole('button');
    await user.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should support disabled state', () => {
    render(<NavBarButton disabled>Disabled</NavBarButton>);
    const button = screen.getByRole('button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
  });

  it('should be keyboard accessible', async () => {
    const user = userEvent.setup();
    render(<NavBarButton>Button</NavBarButton>);

    const button = screen.getByRole('button');
    await user.tab();
    expect(button).toHaveFocus();
  });

  it('should apply custom className', () => {
    const { container } = render(
      <NavBarButton className="custom-class">Button</NavBarButton>
    );
    const button = container.querySelector('.custom-class');
    expect(button).toBeInTheDocument();
  });
});
