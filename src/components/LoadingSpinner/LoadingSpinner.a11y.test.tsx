import { describe, it } from 'vitest';
import { LoadingSpinner } from './LoadingSpinner';
import { testA11y } from '@/test/a11y-helpers';

describe('LoadingSpinner Accessibility', () => {
  it('should have no accessibility violations', async () => {
    await testA11y(<LoadingSpinner ariaLabel="Loading restaurants" />);
  });
});
