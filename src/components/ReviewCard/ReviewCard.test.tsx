import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ReviewCard } from './ReviewCard';
import { mockReview } from '@/test/mockData/reviews';

describe('ReviewCard', () => {
  it('renders restaurant name', () => {
    render(<ReviewCard review={mockReview} />);
    expect(screen.getByText('Burger Palace')).toBeInTheDocument();
  });

  it('renders user name', () => {
    render(<ReviewCard review={mockReview} />);
    expect(screen.getByText(/Reviewed by/)).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('renders all score categories', () => {
    render(<ReviewCard review={mockReview} />);
    expect(screen.getByText('Taste')).toBeInTheDocument();
    expect(screen.getByText('Texture')).toBeInTheDocument();
    expect(screen.getByText('Visual')).toBeInTheDocument();
  });

  it('renders comment when available', () => {
    render(<ReviewCard review={mockReview} />);
    expect(screen.getByText(/Amazing burger!/)).toBeInTheDocument();
  });

  it('renders formatted date', () => {
    render(<ReviewCard review={mockReview} />);
    const timeElement = screen.getByText(/January 15, 2024/);
    expect(timeElement).toBeInTheDocument();
  });

  it('calculates and displays average score', () => {
    render(<ReviewCard review={mockReview} />);
    // Average of 5, 4, 5 = 4.67, rounded to 4.7
    // ScoreDisplay renders the score in multiple places (meter fallback and text span)
    const scoreElements = screen.getAllByText(/4\.7/);
    expect(scoreElements.length).toBeGreaterThan(0);
    
    // Verify the output element with aria-label exists
    const averageScore = screen.getByLabelText(/Average score: 4\.7 out of 5/i);
    expect(averageScore).toBeInTheDocument();
  });

  it('handles review without comment', () => {
    const reviewWithoutComment = { ...mockReview, comment: undefined };
    render(<ReviewCard review={reviewWithoutComment} />);
    expect(screen.queryByText(/Amazing burger!/)).not.toBeInTheDocument();
  });
});

