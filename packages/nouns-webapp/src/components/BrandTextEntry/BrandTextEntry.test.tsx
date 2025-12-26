import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BrandTextEntry from './index';

describe('BrandTextEntry', () => {
  it('should render input field', () => {
    render(<BrandTextEntry value="" onValueChange={() => {}} />);
    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
  });

  it('should call onValueChange when text is entered', async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<BrandTextEntry value="" onValueChange={handleChange} />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, 'test');
    
    expect(handleChange).toHaveBeenCalled();
  });

  it('should display current value', () => {
    render(<BrandTextEntry value="Hello" onValueChange={() => {}} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('Hello');
  });

  it('should handle placeholder text', () => {
    render(
      <BrandTextEntry value="" onValueChange={() => {}} placeholder="Enter text" />
    );
    const input = screen.getByPlaceholderText('Enter text');
    expect(input).toBeInTheDocument();
  });

  it('should be keyboard accessible', async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<BrandTextEntry value="" onValueChange={handleChange} />);
    
    const input = screen.getByRole('textbox');
    await user.tab();
    expect(input).toHaveFocus();
  });
});
