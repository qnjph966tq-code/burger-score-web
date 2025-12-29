import { Link } from 'react-router-dom';
import type { Restaurant } from '@/types';
import { ScoreDisplay } from '@/components/ScoreDisplay/ScoreDisplay';
import './RestaurantCard.css';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const formattedScore = restaurant.averageScore?.toFixed(1);

  return (
    <article className="restaurant-card">
      <header className="restaurant-card__header">
        <h2 className="restaurant-card__name">
          <Link
            to={`/restaurants/${restaurant.id}`}
            className="restaurant-card__link"
          >
            {restaurant.name}
          </Link>
        </h2>
        {restaurant.averageScore !== undefined && formattedScore && (
          <ScoreDisplay 
            score={restaurant.averageScore} 
            ariaLabel={`Average score: ${formattedScore} out of 5`}
          />
        )}
      </header>
      <div className="restaurant-card__body">
        <address className="restaurant-card__address">
          {restaurant.address}
          {restaurant.phoneNumber && (
            <p className="restaurant-card__phone">
              <a href={`tel:${restaurant.phoneNumber}`}>{restaurant.phoneNumber}</a>
            </p>
          )}
          {restaurant.website && (
            <p className="restaurant-card__website">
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
      </div>
      <footer className="restaurant-card__footer">
        <Link
          to={`/restaurants/${restaurant.id}`}
          className="restaurant-card__cta"
          aria-label={`View details and reviews for ${restaurant.name}`}
        >
          View Details
        </Link>
      </footer>
    </article>
  );
}

