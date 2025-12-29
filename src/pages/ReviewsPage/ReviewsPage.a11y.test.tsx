import { describe, it } from 'vitest';
import { ReviewsPage } from './ReviewsPage';
import { testA11y } from '@/test/a11y-helpers';
import { RouterWrapper } from '@/test/router-wrapper';

describe('ReviewsPage Accessibility', () => {
  it('should have no accessibility violations', async () => {
    await testA11y(
      <RouterWrapper>
        <ReviewsPage />
      </RouterWrapper>
    );
  });
});
