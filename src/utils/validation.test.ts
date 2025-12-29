import { describe, it, expect } from 'vitest';
import { validateReviewForm } from './validation';
import type { ReviewFormData } from '@/types';

describe('validateReviewForm', () => {
  const validFormData: ReviewFormData = {
    restaurantId: 'restaurant-1',
    tasteScore: 4,
    textureScore: 5,
    visualScore: 3,
    comment: 'Great burger!',
  };

  it('returns no errors for valid form data', () => {
    const errors = validateReviewForm(validFormData);
    expect(errors).toHaveLength(0);
  });

  it('returns error when restaurantId is missing', () => {
    const formData = { ...validFormData, restaurantId: '' };
    const errors = validateReviewForm(formData);
    expect(errors).toContainEqual({
      field: 'restaurantId',
      message: 'Please select a restaurant',
    });
  });

  it('returns error when tasteScore is out of range', () => {
    const formData = { ...validFormData, tasteScore: 6 };
    const errors = validateReviewForm(formData);
    expect(errors.some((e) => e.field === 'tasteScore')).toBe(true);
  });

  it('returns error when textureScore is out of range', () => {
    const formData = { ...validFormData, textureScore: 0 };
    const errors = validateReviewForm(formData);
    expect(errors.some((e) => e.field === 'textureScore')).toBe(true);
  });

  it('returns error when visualScore is out of range', () => {
    const formData = { ...validFormData, visualScore: -1 };
    const errors = validateReviewForm(formData);
    expect(errors.some((e) => e.field === 'visualScore')).toBe(true);
  });

  it('returns error when comment is too long', () => {
    const longComment = 'a'.repeat(1001);
    const formData = { ...validFormData, comment: longComment };
    const errors = validateReviewForm(formData);
    expect(errors.some((e) => e.field === 'comment')).toBe(true);
  });

  it('allows valid image file', () => {
    const imageFile = new File([''], 'burger.jpg', { type: 'image/jpeg' });
    const formData = { ...validFormData, imageFile };
    const errors = validateReviewForm(formData);
    expect(errors.filter((e) => e.field === 'imageFile')).toHaveLength(0);
  });

  it('returns error for invalid image type', () => {
    const imageFile = new File([''], 'burger.gif', { type: 'image/gif' });
    const formData = { ...validFormData, imageFile };
    const errors = validateReviewForm(formData);
    expect(errors.some((e) => e.field === 'imageFile')).toBe(true);
  });
});

