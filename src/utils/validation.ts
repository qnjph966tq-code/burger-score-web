import type { ReviewFormData } from '@/types';

const MIN_SCORE = 1;
const MAX_SCORE = 5;
const MAX_COMMENT_LENGTH = 1000;
const MAX_IMAGE_SIZE_MB = 5;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

export interface ValidationError {
  field: string;
  message: string;
}

export function validateReviewForm(data: ReviewFormData): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data.restaurantId) {
    errors.push({
      field: 'restaurantId',
      message: 'Please select a restaurant',
    });
  }

  if (
    data.tasteScore < MIN_SCORE ||
    data.tasteScore > MAX_SCORE ||
    !Number.isInteger(data.tasteScore)
  ) {
    errors.push({
      field: 'tasteScore',
      message: `Taste score must be between ${MIN_SCORE} and ${MAX_SCORE}`,
    });
  }

  if (
    data.textureScore < MIN_SCORE ||
    data.textureScore > MAX_SCORE ||
    !Number.isInteger(data.textureScore)
  ) {
    errors.push({
      field: 'textureScore',
      message: `Texture score must be between ${MIN_SCORE} and ${MAX_SCORE}`,
    });
  }

  if (
    data.visualScore < MIN_SCORE ||
    data.visualScore > MAX_SCORE ||
    !Number.isInteger(data.visualScore)
  ) {
    errors.push({
      field: 'visualScore',
      message: `Visual score must be between ${MIN_SCORE} and ${MAX_SCORE}`,
    });
  }

  if (data.comment && data.comment.length > MAX_COMMENT_LENGTH) {
    errors.push({
      field: 'comment',
      message: `Comment must be no more than ${MAX_COMMENT_LENGTH} characters`,
    });
  }

  if (data.imageFile) {
    if (!ALLOWED_IMAGE_TYPES.includes(data.imageFile.type)) {
      errors.push({
        field: 'imageFile',
        message: 'Image must be JPEG, PNG, or WebP format',
      });
    }

    const sizeMB = data.imageFile.size / (1024 * 1024);
    if (sizeMB > MAX_IMAGE_SIZE_MB) {
      errors.push({
        field: 'imageFile',
        message: `Image must be no larger than ${MAX_IMAGE_SIZE_MB}MB`,
      });
    }
  }

  return errors;
}

export function formatOpeningHours(
  hours: string | undefined
): string {
  if (!hours) return 'Closed';
  return hours;
}

