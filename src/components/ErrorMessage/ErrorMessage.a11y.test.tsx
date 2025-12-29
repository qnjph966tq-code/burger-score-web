import { describe, it} from 'vitest';
import { ErrorMessage } from './ErrorMessage';
import { testA11y } from '@/test/a11y-helpers';

describe('ErrorMessage Accessibility', () => {
  it('should have no accessibility violations', async () => {
    await testA11y(<ErrorMessage message="Test error message" />);
  });
});

