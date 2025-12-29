import { useEffect, useState } from 'react';
import { apiService } from '@/services/api';
import { useGeolocation } from '@/hooks/useGeolocation';
import type { Restaurant } from '@/types';
import { RestaurantCard } from '@/components/RestaurantCard/RestaurantCard';
import { LoadingSpinner } from '@/components/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '@/components/ErrorMessage/ErrorMessage';
import './RestaurantsPage.css';

export function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const {
    latitude,
    longitude,
    error: geoError,
    loading: geoLoading,
  } = useGeolocation();

  useEffect(() => {
    const fetchRestaurants = async () => {
      setLoading(true);
      setError(null);

      try {
        let data: Restaurant[];

        if (latitude && longitude) {
          try {
            data = await apiService.getNearbyRestaurants(latitude, longitude);
          } catch (err) {
            console.warn(
              'Failed to fetch nearby restaurants, falling back to all restaurants'
            );
            data = await apiService.getRestaurants();
          }
        } else {
          data = await apiService.getRestaurants();
        }

        setRestaurants(data);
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

    if (!geoLoading) {
      fetchRestaurants();
    }
  }, [latitude, longitude, geoLoading]);

  if (geoLoading || loading) {
    return (
      <main className="restaurants-page">
        <div className="restaurants-page__container">
          <LoadingSpinner ariaLabel="Loading restaurants" />
        </div>
      </main>
    );
  }

  return (
    <main className="restaurants-page">
      <div className="restaurants-page__container">
        <header className="restaurants-page__header">
          <h1>Find Burger Places</h1>
          {geoError && (
            <p className="restaurants-page__geo-note" role="note">
              Unable to access your location. Showing all restaurants.
            </p>
          )}
          {latitude && longitude && !geoError && (
            <p className="restaurants-page__geo-note" role="note">
              Showing restaurants near you
            </p>
          )}
        </header>

        {error && (
          <ErrorMessage message={error} onDismiss={() => setError(null)} />
        )}

        {restaurants.length === 0 && !error && (
          <div
            className="restaurants-page__empty"
            role="status"
            aria-live="polite"
          >
            <p>No restaurants found.</p>
          </div>
        )}

        {restaurants.length > 0 && (
          <section
            className="restaurants-page__list"
            aria-label="Restaurant listings"
          >
            {restaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
