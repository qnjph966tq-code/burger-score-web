import { describe, it, vi } from 'vitest';
import { ImageUpload } from './ImageUpload';
import { testA11y } from '@/test/a11y-helpers';

describe('ImageUpload Accessibility', () => {
  it('should have no accessibility violations', async () => {
    const onFileSelect = vi.fn();
    await testA11y(
      <ImageUpload
        id="test-image"
        label="Upload Image"
        onFileSelect={onFileSelect}
      />
    );
  });
});

