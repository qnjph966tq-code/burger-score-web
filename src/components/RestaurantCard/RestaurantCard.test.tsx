import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { RestaurantCard } from './RestaurantCard';
import { mockRestaurant } from '@/test/mockData/restaurants';
import { RouterWrapper } from '@/test/router-wrapper';

describe('RestaurantCard', () => {
  it('renders restaurant name', () => {
    render(
      <RouterWrapper>
        <RestaurantCard restaurant={mockRestaurant} />
      </RouterWrapper>
    );

    expect(screen.getByText('Burger Palace')).toBeInTheDocument();
  });

  it('renders restaurant address', () => {
    render(
      <RouterWrapper>
        <RestaurantCard restaurant={mockRestaurant} />
      </RouterWrapper>
    );

    expect(screen.getByText('123 Main St, City')).toBeInTheDocument();
  });

  it('renders average score when available', () => {
    render(
      <RouterWrapper>
        <RestaurantCard restaurant={mockRestaurant} />
      </RouterWrapper>
    );

    // ScoreDisplay renders the score value
    const scoreElements = screen.getAllByText(/4\.5/);
    expect(scoreElements.length).toBeGreaterThan(0);

    // Verify the score display element with aria-label exists
    const scoreDisplay = screen.getByLabelText(/Average score: 4\.5 out of 5/i);
    expect(scoreDisplay).toBeInTheDocument();
    expect(scoreDisplay.tagName).toBe('DIV');
  });

  it('renders link to restaurant details', () => {
    render(
      <RouterWrapper>
        <RestaurantCard restaurant={mockRestaurant} />
      </RouterWrapper>
    );

    const link = screen.getByRole('link', { name: /view details/i });
    expect(link).toHaveAttribute('href', '/restaurants/1');
  });

  it('handles restaurant without average score', () => {
    const restaurantWithoutScore = {
      ...mockRestaurant,
      averageScore: undefined,
    };
    render(
      <RouterWrapper>
        <RestaurantCard restaurant={restaurantWithoutScore} />
      </RouterWrapper>
    );

    expect(screen.getByText('Burger Palace')).toBeInTheDocument();
    expect(screen.queryByText(/\/ 5/)).not.toBeInTheDocument();
  });
});
