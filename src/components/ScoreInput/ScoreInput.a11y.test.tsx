import { describe, it, vi } from 'vitest';
import { ScoreInput } from './ScoreInput';
import { testA11y } from '@/test/a11y-helpers';

describe('ScoreInput Accessibility', () => {
  it('should have no accessibility violations', async () => {
    const onChange = vi.fn();
    await testA11y(
      <ScoreInput
        id="test-score"
        label="Test Score"
        value={3}
        onChange={onChange}
      />
    );
  });
});

