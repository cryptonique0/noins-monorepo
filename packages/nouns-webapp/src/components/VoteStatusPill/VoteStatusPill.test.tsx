import { render, screen } from '@testing-library/react';
import VoteStatusPill from './index';

describe('VoteStatusPill', () => {
  it('should render For status', () => {
    render(<VoteStatusPill status="For" />);
    expect(screen.getByText('For')).toBeInTheDocument();
  });

  it('should render Against status', () => {
    render(<VoteStatusPill status="Against" />);
    expect(screen.getByText('Against')).toBeInTheDocument();
  });

  it('should render Abstain status', () => {
    render(<VoteStatusPill status="Abstain" />);
    expect(screen.getByText('Abstain')).toBeInTheDocument();
  });

  it('should apply correct CSS class for For status', () => {
    const { container } = render(<VoteStatusPill status="For" />);
    const pill = container.querySelector('[class*="for"]');
    expect(pill).toBeInTheDocument();
  });

  it('should apply correct CSS class for Against status', () => {
    const { container } = render(<VoteStatusPill status="Against" />);
    const pill = container.querySelector('[class*="against"]');
    expect(pill).toBeInTheDocument();
  });

  it('should apply correct CSS class for Abstain status', () => {
    const { container } = render(<VoteStatusPill status="Abstain" />);
    const pill = container.querySelector('[class*="abstain"]');
    expect(pill).toBeInTheDocument();
  });
});
