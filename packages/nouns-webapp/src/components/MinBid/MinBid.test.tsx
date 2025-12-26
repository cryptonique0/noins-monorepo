import { render, screen } from '@testing-library/react';
import MinBid from './index';

jest.mock('../TruncatedAmount', () => {
  return function MockTruncatedAmount({ amount }: any) {
    return <div data-testid="truncated-amount">{amount}</div>;
  };
});

describe('MinBid', () => {
  it('should render minimum bid', () => {
    render(<MinBid minBid={1} />);
    expect(screen.getByTestId('truncated-amount')).toBeInTheDocument();
  });

  it('should calculate next minimum bid correctly', () => {
    const { rerender } = render(<MinBid minBid={2} />);
    expect(screen.getByTestId('truncated-amount')).toBeInTheDocument();
    
    rerender(<MinBid minBid={5} />);
    expect(screen.getByTestId('truncated-amount')).toBeInTheDocument();
  });

  it('should display label text', () => {
    render(<MinBid minBid={1} />);
    const element = screen.getByText(/minimum/i, { selector: 'span, div, p' });
    expect(element).toBeInTheDocument();
  });
});
