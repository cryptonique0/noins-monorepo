import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BrandNumericEntry from './index';

describe('BrandNumericEntry', () => {
  it('should render numeric input field', () => {
    render(<BrandNumericEntry value="" onValueChange={() => {}} />);
    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
  });

  it('should call onValueChange when number is entered', async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<BrandNumericEntry value="" onValueChange={handleChange} />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, '123');
    
    expect(handleChange).toHaveBeenCalled();
  });

  it('should display current numeric value', () => {
    render(<BrandNumericEntry value="42" onValueChange={() => {}} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('42');
  });

  it('should reject non-numeric input', async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<BrandNumericEntry value="" onValueChange={handleChange} />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, 'abc');
    
    const inputElement = input as HTMLInputElement;
    expect(inputElement.value).not.toContain('abc');
  });

  it('should support decimal numbers', async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(<BrandNumericEntry value="" onValueChange={handleChange} />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, '123.456');
    
    expect(handleChange).toHaveBeenCalled();
  });
});
