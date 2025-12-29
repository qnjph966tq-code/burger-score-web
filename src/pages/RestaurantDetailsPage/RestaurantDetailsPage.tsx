import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { apiService } from '@/services/api';
import type { Restaurant, BurgerReview } from '@/types';
import { ScoreDisplay } from '@/components/ScoreDisplay/ScoreDisplay';
import { ReviewCard } from '@/components/ReviewCard/ReviewCard';
import { LoadingSpinner } from '@/components/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '@/components/ErrorMessage/ErrorMessage';
import { formatOpeningHours } from '@/utils/openingHours';
import './RestaurantDetailsPage.css';

export function RestaurantDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [reviews, setReviews] = useState<BurgerReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) {
        setError('Restaurant ID is required');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const [restaurantData, reviewsData] = await Promise.all([
          apiService.getRestaurant(id),
          apiService.getRestaurantReviews(id),
        ]);

        setRestaurant(restaurantData);
        setReviews(reviewsData);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Failed to load restaurant details. Please try again later.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <main className="restaurant-details-page">
        <div className="restaurant-details-page__container">
          <LoadingSpinner ariaLabel="Loading restaurant details" />
        </div>
      </main>
    );
  }

  if (error || !restaurant) {
    return (
      <main className="restaurant-details-page">
        <div className="restaurant-details-page__container">
          <ErrorMessage
            message={error || 'Restaurant not found'}
            onDismiss={() => navigate('/')}
          />
          <Link to="/" className="restaurant-details-page__back-link">
            Back to Restaurants
          </Link>
        </div>
      </main>
    );
  }

  const openingHours = formatOpeningHours(restaurant.openingHours);
  const formattedScore = restaurant.averageScore?.toFixed(1);

  return (
    <main className="restaurant-details-page">
      <div className="restaurant-details-page__container">
        <Link
          to="/"
          className="restaurant-details-page__back-link"
          aria-label="Back to restaurants list"
        >
          ← Back to Restaurants
        </Link>

        <article className="restaurant-details">
          <header className="restaurant-details__header">
            <h1 className="restaurant-details__name">{restaurant.name}</h1>
            {restaurant.averageScore !== undefined && formattedScore && (
              <ScoreDisplay
                score={restaurant.averageScore}
                ariaLabel={`Average score: ${formattedScore} out of 5`}
              />
            )}
          </header>

          <div className="restaurant-details__info">
            <section className="restaurant-details__contact">
              <h2 className="restaurant-details__section-title">Contact</h2>
              <address className="restaurant-details__address">
                {restaurant.address}
                {restaurant.phoneNumber && (
                  <p className="restaurant-details__phone">
                    <a href={`tel:${restaurant.phoneNumber}`}>
                      {restaurant.phoneNumber}
                    </a>
                  </p>
                )}
                {restaurant.website && (
                  <p className="restaurant-details__website">
                    <a
                      href={restaurant.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit website
                    </a>
                  </p>
                )}
              </address>
            </section>

            {openingHours.length > 0 && (
              <section className="restaurant-details__hours">
                <h2 className="restaurant-details__section-title">
                  Opening Hours
                </h2>
                <dl className="restaurant-details__hours-list">
                  {openingHours.map(item => (
                    <div
                      key={item.day}
                      className="restaurant-details__hours-item"
                    >
                      <dt>{item.day}</dt>
                      <dd>{item.hours}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>

          <section className="restaurant-details__reviews">
            <div className="restaurant-details__reviews-header">
              <h2 className="restaurant-details__section-title">
                Reviews ({reviews.length})
              </h2>
              <Link
                to={`/submit-review?restaurantId=${restaurant.id}`}
                className="restaurant-details__submit-review-link"
              >
                Submit a Review
              </Link>
            </div>

            {reviews.length === 0 ? (
              <div
                className="restaurant-details__no-reviews"
                role="status"
                aria-live="polite"
              >
                <p>No reviews yet. Be the first to review this restaurant!</p>
                <Link
                  to={`/submit-review?restaurantId=${restaurant.id}`}
                  className="restaurant-details__submit-review-link"
                >
                  Submit a Review
                </Link>
              </div>
            ) : (
              <div className="restaurant-details__reviews-list">
                {reviews.map(review => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            )}
          </section>
        </article>
      </div>
    </main>
  );
}
