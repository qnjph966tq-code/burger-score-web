import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { RestaurantCard } from './RestaurantCard';
import { mockRestaurant } from '@/test/mockData/restaurants';
import { testA11y } from '@/test/a11y-helpers';
import { RouterWrapper } from '@/test/router-wrapper';

describe('RestaurantCard Accessibility', () => {
  it('should have no accessibility violations', async () => {
    await testA11y(
      <RouterWrapper>
        <RestaurantCard restaurant={mockRestaurant} />
      </RouterWrapper>
    );
  });

  it('should use semantic HTML article element', () => {
    const { container } = render(
      <RouterWrapper>
        <RestaurantCard restaurant={mockRestaurant} />
      </RouterWrapper>
    );

    const article = container.querySelector('article');
    expect(article).toBeInTheDocument();
  });

  it('should have proper heading hierarchy', () => {
    render(
      <RouterWrapper>
        <RestaurantCard restaurant={mockRestaurant} />
      </RouterWrapper>
    );

    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveTextContent('Burger Palace');
  });

  it('should have accessible address element', () => {
    render(
      <RouterWrapper>
        <RestaurantCard restaurant={mockRestaurant} />
      </RouterWrapper>
    );

    const address = screen.getByText('123 Main St, City');
    expect(address.closest('address')).toBeInTheDocument();
  });

  it('should have accessible links', () => {
    render(
      <RouterWrapper>
        <RestaurantCard restaurant={mockRestaurant} />
      </RouterWrapper>
    );

    const link = screen.getByRole('link', { name: /view details/i });
    expect(link).toHaveAttribute('href', '/restaurants/1');
    expect(link).toHaveAttribute(
      'aria-label',
      expect.stringContaining('View details and reviews')
    );
  });

  it('should have accessible score display', () => {
    render(
      <RouterWrapper>
        <RestaurantCard restaurant={mockRestaurant} />
      </RouterWrapper>
    );

    const score = screen.getByLabelText(/Average score: 4\.5 out of 5/i);
    expect(score).toBeInTheDocument();
  });
});

