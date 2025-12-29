import { useEffect, useState } from 'react';
import { apiService } from '@/services/api';
import type { BurgerReview } from '@/types';
import { ReviewCard } from '@/components/ReviewCard/ReviewCard';
import { LoadingSpinner } from '@/components/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '@/components/ErrorMessage/ErrorMessage';
import './ReviewsPage.css';

export function ReviewsPage() {
  const [reviews, setReviews] = useState<BurgerReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await apiService.getReviews();
        setReviews(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Failed to load reviews. Please try again later.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  if (loading) {
    return (
      <main className="reviews-page">
        <div className="reviews-page__container">
          <LoadingSpinner ariaLabel="Loading reviews" />
        </div>
      </main>
    );
  }

  return (
    <main className="reviews-page">
      <div className="reviews-page__container">
        <header className="reviews-page__header">
          <h1>Burger Reviews</h1>
          <p className="reviews-page__subtitle">
            See what fellow burger fanatics are saying
          </p>
        </header>

        {error && (
          <ErrorMessage message={error} onDismiss={() => setError(null)} />
        )}

        {reviews.length === 0 && !error && (
          <div className="reviews-page__empty" role="status" aria-live="polite">
            <p>No reviews yet. Be the first to submit a review!</p>
          </div>
        )}

        {reviews.length > 0 && (
          <section className="reviews-page__list" aria-label="Burger reviews">
            {reviews.map(review => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
