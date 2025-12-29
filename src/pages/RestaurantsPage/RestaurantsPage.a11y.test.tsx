import { describe, it } from 'vitest';
import { RestaurantsPage } from './RestaurantsPage';
import { testA11y } from '@/test/a11y-helpers';
import { RouterWrapper } from '@/test/router-wrapper';

describe('RestaurantsPage Accessibility', () => {
  it('should have no accessibility violations', async () => {
    await testA11y(
      <RouterWrapper>
        <RestaurantsPage />
      </RouterWrapper>
    );
  });
});
