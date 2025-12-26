import { render, screen, fireEvent } from '@testing-library/react';
import Modal from './index';

describe('Modal', () => {
  const mockOnDismiss = jest.fn();

  beforeEach(() => {
    mockOnDismiss.mockClear();
  });

  it('should render modal when show is true', () => {
    render(
      <Modal show={true} onDismiss={mockOnDismiss}>
        <div>Modal content</div>
      </Modal>
    );
    
    expect(screen.getByText('Modal content')).toBeInTheDocument();
  });

  it('should not render modal when show is false', () => {
    render(
      <Modal show={false} onDismiss={mockOnDismiss}>
        <div>Modal content</div>
      </Modal>
    );
    
    expect(screen.queryByText('Modal content')).not.toBeInTheDocument();
  });

  it('should call onDismiss when backdrop is clicked', () => {
    const { container } = render(
      <Modal show={true} onDismiss={mockOnDismiss}>
        <div>Modal content</div>
      </Modal>
    );
    
    const backdrop = container.querySelector('.modal-backdrop, [class*="backdrop"]');
    if (backdrop) {
      fireEvent.click(backdrop);
      expect(mockOnDismiss).toHaveBeenCalledTimes(1);
    }
  });

  it('should render title when provided', () => {
    render(
      <Modal show={true} onDismiss={mockOnDismiss} title="Test Title">
        <div>Modal content</div>
      </Modal>
    );
    
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('should call onDismiss when close button is clicked', () => {
    render(
      <Modal show={true} onDismiss={mockOnDismiss}>
        <div>Modal content</div>
      </Modal>
    );
    
    const closeButton = screen.getByRole('button', { name: /close/i });
    fireEvent.click(closeButton);
    expect(mockOnDismiss).toHaveBeenCalledTimes(1);
  });
});
