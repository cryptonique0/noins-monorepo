import { render, screen } from '@testing-library/react';
import Winner from './index';

jest.mock('../ShortAddress', () => {
  return function MockShortAddress({ address }: any) {
    return <div data-testid="short-address">{address}</div>;
  };
});

describe('Winner', () => {
  const mockAddress = '0x1234567890123456789012345678901234567890';

  it('should render winner component', () => {
    render(<Winner winner={mockAddress} />);
    expect(screen.getByTestId('short-address')).toBeInTheDocument();
  });

  it('should display winner label', () => {
    render(<Winner winner={mockAddress} />);
    expect(screen.getByText(/winner/i, { selector: 'span, div, p' })).toBeInTheDocument();
  });

  it('should render different winner addresses', () => {
    const address1 = '0x1111111111111111111111111111111111111111';
    const address2 = '0x2222222222222222222222222222222222222222';

    const { rerender } = render(<Winner winner={address1} />);
    expect(screen.getByTestId('short-address')).toBeInTheDocument();

    rerender(<Winner winner={address2} />);
    expect(screen.getByTestId('short-address')).toBeInTheDocument();
  });
});
