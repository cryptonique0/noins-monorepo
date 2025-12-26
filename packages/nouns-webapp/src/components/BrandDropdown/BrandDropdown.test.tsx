import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BrandDropdown from './index';

describe('BrandDropdown', () => {
  const options = [
    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' },
    { label: 'Option 3', value: '3' },
  ];

  it('should render dropdown trigger', () => {
    render(
      <BrandDropdown value="1" onValueChange={() => {}} options={options} />
    );
    const dropdown = screen.getByRole('button');
    expect(dropdown).toBeInTheDocument();
  });

  it('should display selected option', () => {
    render(
      <BrandDropdown value="1" onValueChange={() => {}} options={options} />
    );
    expect(screen.getByText('Option 1')).toBeInTheDocument();
  });

  it('should call onValueChange when option is selected', async () => {
    const user = userEvent.setup();
    const handleChange = jest.fn();
    render(
      <BrandDropdown value="1" onValueChange={handleChange} options={options} />
    );

    const dropdown = screen.getByRole('button');
    await user.click(dropdown);

    const option = await screen.findByText('Option 2');
    await user.click(option);

    expect(handleChange).toHaveBeenCalledWith('2');
  });

  it('should be keyboard accessible', async () => {
    const user = userEvent.setup();
    render(
      <BrandDropdown value="1" onValueChange={() => {}} options={options} />
    );

    const dropdown = screen.getByRole('button');
    await user.tab();
    expect(dropdown).toHaveFocus();
  });
});
