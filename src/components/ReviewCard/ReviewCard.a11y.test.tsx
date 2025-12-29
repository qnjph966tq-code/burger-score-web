import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ReviewCard } from './ReviewCard';
import { mockReview } from '@/test/mockData/reviews';
import { testA11y } from '@/test/a11y-helpers';

describe('ReviewCard Accessibility', () => {
  it('should have no accessibility violations', async () => {
    await testA11y(<ReviewCard review={mockReview} />);
  });

  it('should use semantic HTML article element', () => {
    const { container } = render(<ReviewCard review={mockReview} />);
    const article = container.querySelector('article');
    expect(article).toBeInTheDocument();
  });

  it('should have proper heading hierarchy', () => {
    render(<ReviewCard review={mockReview} />);
    const heading = screen.getByRole('heading', { level: 3 });
    expect(heading).toHaveTextContent('Burger Palace');
  });

  it('should have accessible definition list for scores', () => {
    render(<ReviewCard review={mockReview} />);

    const tasteTerm = screen.getByText('Taste');
    const textureTerm = screen.getByText('Texture');
    const visualTerm = screen.getByText('Visual');

    expect(tasteTerm.closest('dl')).toBeInTheDocument();
    expect(textureTerm.closest('dl')).toBeInTheDocument();
    expect(visualTerm.closest('dl')).toBeInTheDocument();
  });

  it('should have accessible time element', () => {
    render(<ReviewCard review={mockReview} />);

    const timeElement = screen.getByText(/January 15, 2024/);
    expect(timeElement.closest('time')).toHaveAttribute(
      'dateTime',
      '2024-01-15T10:00:00Z'
    );
  });

  it('should have accessible score display', () => {
    const { container } = render(<ReviewCard review={mockReview} />);

    const outputElement = container.querySelector('output[name="average-score"]');
    expect(outputElement).toBeInTheDocument();
    expect(outputElement).toHaveAttribute('aria-label', 'Average score: 4.7 out of 5');
    expect(outputElement).toHaveAttribute('for', `taste-${mockReview.id} texture-${mockReview.id} visual-${mockReview.id}`);

    const averageScore = screen.getByLabelText(/Average score: 4\.7 out of 5/i);
    expect(averageScore).toBeInTheDocument();
  });
});

