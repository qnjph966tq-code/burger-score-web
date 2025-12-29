import { describe, it } from 'vitest';
import { Header } from './Header';
import { testA11y } from '@/test/a11y-helpers';
import { RouterWrapper } from '@/test/router-wrapper';

describe('Header Accessibility', () => {
  it('should have no accessibility violations', async () => {
    await testA11y(
      <RouterWrapper>
        <Header />
      </RouterWrapper>
    );
  });
});

