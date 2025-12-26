import { render, screen } from '@testing-library/react';
import GrayCircle from './index';

describe('GrayCircle', () => {
  it('should render without crashing', () => {
    render(<GrayCircle />);
    const circle = screen.getByRole('presentation', { hidden: true });
    expect(circle).toBeInTheDocument();
  });

  it('should apply correct CSS classes', () => {
    const { container } = render(<GrayCircle />);
    const circle = container.querySelector('[class*="grayCircle"]');
    expect(circle).toBeInTheDocument();
  });

  it('should render as a div element', () => {
    const { container } = render(<GrayCircle />);
    const divElement = container.querySelector('div');
    expect(divElement).toBeInTheDocument();
  });
});
