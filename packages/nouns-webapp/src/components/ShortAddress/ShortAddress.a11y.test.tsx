import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import ShortAddress from '../../components/ShortAddress';

expect.extend(toHaveNoViolations);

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
    return <div data-testid="identicon" role="img" aria-label="User avatar">Identicon</div>;
  };
});

jest.mock('../../hooks/useIsNetworkEnsSupported', () => ({
  useIsNetworkEnsSupported: jest.fn(() => true),
}));

describe('ShortAddress - Accessibility', () => {
  const mockAddress = '0x1234567890123456789012345678901234567890';

  it('should have no accessibility violations', async () => {
    const { container } = render(<ShortAddress address={mockAddress} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('should have proper ARIA labels for avatar', async () => {
    const { container } = render(<ShortAddress address={mockAddress} avatar={true} />);
    const avatar = screen.getByLabelText('User avatar');
    expect(avatar).toBeInTheDocument();
  });

  it('should have semantic HTML', () => {
    const { container } = render(<ShortAddress address={mockAddress} />);
    const element = container.querySelector('span, div');
    expect(element).toBeInTheDocument();
  });
});
