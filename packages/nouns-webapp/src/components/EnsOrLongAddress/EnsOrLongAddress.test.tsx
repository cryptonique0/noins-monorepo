import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EnsOrLongAddress from './index';

jest.mock('../../utils/ensLookup', () => ({
  useReverseENSLookUp: jest.fn(),
}));

jest.mock('../../utils/addressAndENSDisplayUtils', () => ({
  useShortAddress: jest.fn((addr) => `${addr.slice(0, 6)}...${addr.slice(-4)}`),
}));

describe('EnsOrLongAddress', () => {
  const mockAddress = '0x1234567890123456789012345678901234567890';

  it('should render address', () => {
    render(<EnsOrLongAddress address={mockAddress} />);
    expect(screen.getByText(mockAddress)).toBeInTheDocument();
  });

  it('should display ENS name when available', () => {
    const { useReverseENSLookUp } = require('../../utils/ensLookup');
    useReverseENSLookUp.mockReturnValue('vitalik.eth');
    
    render(<EnsOrLongAddress address={mockAddress} />);
    expect(screen.getByText('vitalik.eth')).toBeInTheDocument();
  });

  it('should be copyable to clipboard', async () => {
    const user = userEvent.setup();
    render(<EnsOrLongAddress address={mockAddress} />);
    const element = screen.getByText(mockAddress);
    
    await user.click(element);
  });
});
