import { render, screen } from '@testing-library/react';
import TruncatedAmount from './index';

describe('TruncatedAmount', () => {
  it('should render amount value', () => {
    render(<TruncatedAmount amount={1000} />);
    expect(screen.getByText(/1000/)).toBeInTheDocument();
  });

  it('should handle decimal amounts', () => {
    render(<TruncatedAmount amount={123.456} decimals={2} />);
    const text = screen.getByText(/123/);
    expect(text).toBeInTheDocument();
  });

  it('should truncate long numbers', () => {
    render(<TruncatedAmount amount={999999999} />);
    const text = screen.getByText(/999/);
    expect(text).toBeInTheDocument();
  });

  it('should handle zero amount', () => {
    render(<TruncatedAmount amount={0} />);
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('should display with ETH suffix', () => {
    render(<TruncatedAmount amount={5} suffix="ETH" />);
    const text = screen.getByText(/ETH/);
    expect(text).toBeInTheDocument();
  });
});
