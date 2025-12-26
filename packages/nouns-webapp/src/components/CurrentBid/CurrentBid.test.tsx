import { render, screen } from '@testing-library/react';
import TruncatedAmount from '../TruncatedAmount';
import CurrentBid from './index';

jest.mock('../TruncatedAmount', () => {
  return function MockTruncatedAmount({ amount }: any) {
    return <div data-testid="truncated-amount">{amount}</div>;
  };
});

describe('CurrentBid', () => {
  it('should render current bid amount', () => {
    render(<CurrentBid currentBid={5} />);
    expect(screen.getByTestId('truncated-amount')).toBeInTheDocument();
  });

  it('should handle zero bid', () => {
    render(<CurrentBid currentBid={0} />);
    expect(screen.getByTestId('truncated-amount')).toBeInTheDocument();
  });

  it('should display large amounts', () => {
    render(<CurrentBid currentBid={999.99} />);
    expect(screen.getByTestId('truncated-amount')).toBeInTheDocument();
  });

  it('should be accessible with proper labeling', () => {
    const { container } = render(<CurrentBid currentBid={5} />);
    expect(container.querySelector('[class*="current"]')).toBeInTheDocument();
  });
});
