import { render, screen } from '@testing-library/react';
import Identicon from './index';

jest.mock('@davatar/react', () => ({
  Davatar: jest.fn(() => <div data-testid="davatar">Davatar</div>),
}));

describe('Identicon', () => {
  const mockAddress = '0x1234567890123456789012345678901234567890';

  it('should render identicon element', () => {
    render(<Identicon address={mockAddress} size={24} />);
    const identicon = screen.getByTestId('davatar');
    expect(identicon).toBeInTheDocument();
  });

  it('should accept size prop', () => {
    const { rerender } = render(<Identicon address={mockAddress} size={32} />);
    expect(screen.getByTestId('davatar')).toBeInTheDocument();
    
    rerender(<Identicon address={mockAddress} size={48} />);
    expect(screen.getByTestId('davatar')).toBeInTheDocument();
  });

  it('should render with different addresses', () => {
    const address1 = '0x1111111111111111111111111111111111111111';
    const address2 = '0x2222222222222222222222222222222222222222';
    
    const { rerender } = render(<Identicon address={address1} size={24} />);
    expect(screen.getByTestId('davatar')).toBeInTheDocument();
    
    rerender(<Identicon address={address2} size={24} />);
    expect(screen.getByTestId('davatar')).toBeInTheDocument();
  });
});
