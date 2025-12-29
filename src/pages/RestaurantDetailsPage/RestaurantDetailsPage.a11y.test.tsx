import { describe, it } from 'vitest';
import { RestaurantDetailsPage } from './RestaurantDetailsPage';
import { testA11y } from '@/test/a11y-helpers';
import { RouterWrapper } from '@/test/router-wrapper';

describe('RestaurantDetailsPage Accessibility', () => {
  it('should have no accessibility violations', async () => {
    await testA11y(
      <RouterWrapper>
        <RestaurantDetailsPage />
      </RouterWrapper>
    );
  });
});
