import { render, screen, fireEvent } from '@testing-library/react';
import WalletButton, { WALLET_TYPE } from './index';

describe('WalletButton', () => {
  it('renders with correct label and logo alt', () => {
    const handleClick = jest.fn();
    render(<WalletButton onClick={handleClick} walletType={WALLET_TYPE.metamask} />);
    expect(screen.getByRole('button', { name: /connect metamask wallet/i })).toBeInTheDocument();
    expect(screen.getByAltText(/metamask logo/i)).toBeInTheDocument();
  });

  it('fires onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<WalletButton onClick={handleClick} walletType={WALLET_TYPE.walletconnect} />);
    fireEvent.click(screen.getByRole('button', { name: /connect walletconnect wallet/i }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
