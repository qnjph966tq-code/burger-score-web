import { describe, it } from 'vitest';
import { ScoreDisplay } from './ScoreDisplay';
import { testA11y } from '@/test/a11y-helpers';

describe('ScoreDisplay Accessibility', () => {
  it('should have no accessibility violations', async () => {
    await testA11y(
      <ScoreDisplay score={4.5} ariaLabel="Average score: 4.5 out of 5" />
    );
  });
});
