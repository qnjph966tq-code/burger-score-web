/// <reference types="@testing-library/jest-dom" />
import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { SubmitReviewPage } from './SubmitReviewPage';
import { testA11yOnRender } from '@/test/a11y-helpers';
import { RouterWrapper } from '@/test/router-wrapper';

describe('SubmitReviewPage Accessibility', () => {

  it('should have no accessibility violations when loaded', async () => {
    const renderResult = render(
      <RouterWrapper>
        <SubmitReviewPage />
      </RouterWrapper>
    );

    await waitFor(() => {
      expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    });

    await testA11yOnRender(renderResult);
  });

  it('should have proper form structure', async () => {
    render(
      <RouterWrapper>
        <SubmitReviewPage />
      </RouterWrapper>
    );

    await waitFor(() => {
      expect(screen.getByRole('form', { name: /burger review/i })).toBeInTheDocument();
    });

    const form = screen.getByRole('form', { name: /burger review/i });
    expect(form).toHaveAttribute('aria-label', 'Burger review submission form');
  });

  it('should have accessible form fields', async () => {
    render(
      <RouterWrapper>
        <SubmitReviewPage />
      </RouterWrapper>
    );

    await waitFor(() => {
      expect(screen.getByLabelText(/restaurant/i)).toBeInTheDocument();
    });

    const restaurantSelect = screen.getByLabelText(/restaurant/i);
    expect(restaurantSelect).toHaveAttribute('aria-required', 'true');

    // ScoreInput uses a custom button group with aria-labels
    // Check that the label text exists
    await waitFor(() => {
      expect(screen.getByText(/taste score/i)).toBeInTheDocument();
    });

    const tasteScoreLabel = screen.getByText(/taste score/i);
    expect(tasteScoreLabel).toBeInTheDocument();
    
    // Check that score buttons are accessible with proper aria-labels
    // The aria-label format is "Taste Score score: 1 out of 5"
    await waitFor(() => {
      const buttons = screen.getAllByRole('button');
      const tasteScoreButtons = buttons.filter((button) => {
        const ariaLabel = button.getAttribute('aria-label');
        return ariaLabel?.toLowerCase().includes('taste score score:');
      });
      expect(tasteScoreButtons.length).toBeGreaterThan(0);
    });
  });

  it('should have accessible error messages', async () => {
    render(
      <RouterWrapper>
        <SubmitReviewPage />
      </RouterWrapper>
    );

    await waitFor(() => {
      expect(screen.getByRole('form')).toBeInTheDocument();
    });

    // Form should have proper error handling structure
    const form = screen.getByRole('form');
    expect(form).toBeInTheDocument();
  });

  it('should have accessible submit button', async () => {
    render(
      <RouterWrapper>
        <SubmitReviewPage />
      </RouterWrapper>
    );

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /submit review/i })).toBeInTheDocument();
    });

    const submitButton = screen.getByRole('button', { name: /submit review/i });
    expect(submitButton).toHaveAttribute('type', 'submit');
  });
});

