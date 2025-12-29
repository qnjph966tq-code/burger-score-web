import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { apiService } from '@/services/api';
import type { Restaurant, ReviewFormData } from '@/types';
import { validateReviewForm } from '@/utils/validation';
import { ScoreInput } from '@/components/ScoreInput/ScoreInput';
import { ImageUpload } from '@/components/ImageUpload/ImageUpload';
import { LoadingSpinner } from '@/components/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '@/components/ErrorMessage/ErrorMessage';
import './SubmitReviewPage.css';

export function SubmitReviewPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const restaurantIdFromQuery = searchParams.get('restaurantId') || '';

  const [formData, setFormData] = useState<ReviewFormData>({
    restaurantId: restaurantIdFromQuery,
    tasteScore: 0,
    textureScore: 0,
    visualScore: 0,
    comment: '',
    imageFile: undefined,
  });
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<
    string | undefined
  >();

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const data = await apiService.getRestaurants();
        setRestaurants(data);

        if (
          restaurantIdFromQuery &&
          data.some(r => r.id === restaurantIdFromQuery)
        ) {
          setFormData(prev => ({
            ...prev,
            restaurantId: restaurantIdFromQuery,
          }));
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Failed to load restaurants. Please try again later.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, [restaurantIdFromQuery]);

  const handleInputChange = (
    field: keyof ReviewFormData,
    value: string | number | File | null
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    if (formErrors[field]) {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleImageSelect = async (file: File | null) => {
    if (!file) {
      setUploadedImageUrl(undefined);
      handleInputChange('imageFile', null);
      return;
    }

    setUploadingImage(true);
    try {
      // Get pre-signed URL from API
      const { uploadUrl, imageUrl } = await apiService.getPresignedUploadUrl(
        file.name,
        file.type
      );

      // Upload directly to S3
      await apiService.uploadImageToS3(file, uploadUrl);

      // Store the final image URL and file
      setUploadedImageUrl(imageUrl);
      handleInputChange('imageFile', file);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to prepare image upload. Please try again.'
      );
      setUploadedImageUrl(undefined);
      handleInputChange('imageFile', null);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setFormErrors({});

    const validationErrors = validateReviewForm(formData);
    if (validationErrors.length > 0) {
      const errorMap: Record<string, string> = {};
      validationErrors.forEach(err => {
        errorMap[err.field] = err.message;
      });
      setFormErrors(errorMap);

      const firstErrorField = document.getElementById(
        validationErrors[0].field
      );
      if (firstErrorField) {
        firstErrorField.focus();
      }
      return;
    }

    setSubmitting(true);

    try {
      const reviewData = {
        ...formData,
        imageUrl: uploadedImageUrl,
      };
      await apiService.submitReview(reviewData);

      navigate('/reviews', {
        state: { message: 'Review submitted successfully!' },
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to submit review. Please try again later.'
      );
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="submit-review-page">
        <div className="submit-review-page__container">
          <LoadingSpinner ariaLabel="Loading form" />
        </div>
      </main>
    );
  }

  return (
    <main className="submit-review-page">
      <div className="submit-review-page__container">
        <header className="submit-review-page__header">
          <h1>Submit a Burger Review</h1>
          <p className="submit-review-page__subtitle">
            Share your burger experience with fellow fanatics
          </p>
        </header>

        {error && (
          <ErrorMessage message={error} onDismiss={() => setError(null)} />
        )}

        <form
          onSubmit={handleSubmit}
          className="submit-review-page__form"
          noValidate
          aria-label="Burger review submission form"
        >
          <div className="submit-review-page__field">
            <label htmlFor="restaurantId" className="submit-review-page__label">
              Restaurant
              <span
                className="submit-review-page__required"
                aria-label="required"
              >
                {' '}
                *
              </span>
            </label>
            <select
              id="restaurantId"
              value={formData.restaurantId}
              onChange={e => handleInputChange('restaurantId', e.target.value)}
              className={`submit-review-page__select ${
                formErrors.restaurantId
                  ? 'submit-review-page__select--error'
                  : ''
              }`}
              required
              aria-required="true"
              aria-invalid={!!formErrors.restaurantId}
              aria-describedby={
                formErrors.restaurantId ? 'restaurantId-error' : undefined
              }
            >
              <option value="">Select a restaurant</option>
              {restaurants.map(restaurant => (
                <option key={restaurant.id} value={restaurant.id}>
                  {restaurant.name}
                </option>
              ))}
            </select>
            {formErrors.restaurantId && (
              <span
                id="restaurantId-error"
                className="submit-review-page__field-error"
                role="alert"
              >
                {formErrors.restaurantId}
              </span>
            )}
          </div>

          <ScoreInput
            id="tasteScore"
            label="Taste Score"
            value={formData.tasteScore}
            onChange={value => handleInputChange('tasteScore', value)}
            min={1}
            max={5}
            required
            aria-describedby={
              formErrors.tasteScore ? 'tasteScore-error' : undefined
            }
          />
          {formErrors.tasteScore && (
            <span
              id="tasteScore-error"
              className="submit-review-page__field-error"
              role="alert"
            >
              {formErrors.tasteScore}
            </span>
          )}

          <ScoreInput
            id="textureScore"
            label="Texture Score"
            value={formData.textureScore}
            onChange={value => handleInputChange('textureScore', value)}
            min={1}
            max={5}
            required
            aria-describedby={
              formErrors.textureScore ? 'textureScore-error' : undefined
            }
          />
          {formErrors.textureScore && (
            <span
              id="textureScore-error"
              className="submit-review-page__field-error"
              role="alert"
            >
              {formErrors.textureScore}
            </span>
          )}

          <ScoreInput
            id="visualScore"
            label="Visual Presentation Score"
            value={formData.visualScore}
            onChange={value => handleInputChange('visualScore', value)}
            min={1}
            max={5}
            required
            aria-describedby={
              formErrors.visualScore ? 'visualScore-error' : undefined
            }
          />
          {formErrors.visualScore && (
            <span
              id="visualScore-error"
              className="submit-review-page__field-error"
              role="alert"
            >
              {formErrors.visualScore}
            </span>
          )}

          <div className="submit-review-page__field">
            <label htmlFor="comment" className="submit-review-page__label">
              Comment (optional)
            </label>
            <textarea
              id="comment"
              value={formData.comment}
              onChange={e => handleInputChange('comment', e.target.value)}
              className={`submit-review-page__textarea ${
                formErrors.comment ? 'submit-review-page__textarea--error' : ''
              }`}
              rows={5}
              maxLength={1000}
              aria-invalid={!!formErrors.comment}
              aria-describedby={
                formErrors.comment
                  ? 'comment-error comment-hint'
                  : 'comment-hint'
              }
            />
            <span id="comment-hint" className="submit-review-page__hint">
              {formData.comment.length} / 1000 characters
            </span>
            {formErrors.comment && (
              <span
                id="comment-error"
                className="submit-review-page__field-error"
                role="alert"
              >
                {formErrors.comment}
              </span>
            )}
          </div>

          <ImageUpload
            id="imageFile"
            label="Burger Image (optional)"
            onFileSelect={handleImageSelect}
            currentFile={formData.imageFile}
            disabled={uploadingImage}
            aria-describedby={
              formErrors.imageFile ? 'imageFile-error' : undefined
            }
          />
          {uploadingImage && (
            <p
              className="submit-review-page__hint"
              role="status"
              aria-live="polite"
            >
              Uploading image...
            </p>
          )}
          {formErrors.imageFile && (
            <span
              id="imageFile-error"
              className="submit-review-page__field-error"
              role="alert"
            >
              {formErrors.imageFile}
            </span>
          )}

          <div className="submit-review-page__actions">
            <button
              type="submit"
              className="submit-review-page__submit"
              disabled={submitting}
              aria-busy={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
            <button
              type="button"
              className="submit-review-page__cancel"
              onClick={() => navigate('/')}
              disabled={submitting}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
