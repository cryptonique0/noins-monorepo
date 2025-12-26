import { render, screen } from '@testing-library/react';
import ShortAddress from './index';

jest.mock('../../utils/ensLookup', () => ({
  useReverseENSLookUp: jest.fn(),
}));

jest.mock('../../utils/resolveNounsContractAddress', () => ({
  resolveNounContractAddress: jest.fn(),
}));

jest.mock('@usedapp/core', () => ({
  useEthers: jest.fn(() => ({ library: null })),
}));

jest.mock('../../utils/moderation/containsBlockedText', () => ({
  containsBlockedText: jest.fn(() => false),
}));

jest.mock('../../utils/addressAndENSDisplayUtils', () => ({
  useShortAddress: jest.fn((address) => `${address.slice(0, 6)}...${address.slice(-4)}`),
}));

jest.mock('../Identicon', () => {
  return function Identicon() {
    return <div data-testid="identicon">Identicon</div>;
  };
});

jest.mock('../../hooks/useIsNetworkEnsSupported', () => ({
  useIsNetworkEnsSupported: jest.fn(() => true),
}));

describe('ShortAddress', () => {
  const mockAddress = '0x1234567890123456789012345678901234567890';

  it('should render shortened address', () => {
    render(<ShortAddress address={mockAddress} />);
    expect(screen.getByText(/0x1234.../)).toBeInTheDocument();
  });

  it('should render avatar when avatar prop is true', () => {
    render(<ShortAddress address={mockAddress} avatar={true} />);
    expect(screen.getByTestId('identicon')).toBeInTheDocument();
  });

  it('should not render avatar when avatar prop is false', () => {
    render(<ShortAddress address={mockAddress} avatar={false} />);
    expect(screen.queryByTestId('identicon')).not.toBeInTheDocument();
  });

  it('should display ENS name when available', () => {
    const { useReverseENSLookUp } = require('../../utils/ensLookup');
    useReverseENSLookUp.mockReturnValue('vitalik.eth');
    
    render(<ShortAddress address={mockAddress} />);
    expect(screen.getByText('vitalik.eth')).toBeInTheDocument();
  });
});
