import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ScoreInput } from './ScoreInput';

describe('ScoreInput', () => {
  it('renders with label', () => {
    const onChange = vi.fn();
    render(
      <ScoreInput
        id="test-score"
        label="Test Score"
        value={3}
        onChange={onChange}
      />
    );

    expect(screen.getByText('Test Score')).toBeInTheDocument();
  });

  it('renders score buttons from min to max', () => {
    const onChange = vi.fn();
    render(
      <ScoreInput
        id="test-score"
        label="Test Score"
        value={3}
        onChange={onChange}
        min={1}
        max={5}
      />
    );

    expect(screen.getByRole('button', { name: /score: 1/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /score: 5/i })).toBeInTheDocument();
  });

  it('calls onChange when button is clicked', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <ScoreInput
        id="test-score"
        label="Test Score"
        value={3}
        onChange={onChange}
      />
    );

    const button = screen.getByRole('button', { name: /score: 4/i });
    await user.click(button);

    expect(onChange).toHaveBeenCalledWith(4);
  });

  it('marks selected value as pressed', () => {
    const onChange = vi.fn();
    render(
      <ScoreInput
        id="test-score"
        label="Test Score"
        value={3}
        onChange={onChange}
      />
    );

    const selectedButton = screen.getByRole('button', { name: /score: 3/i });
    expect(selectedButton).toHaveAttribute('aria-pressed', 'true');
  });
});

