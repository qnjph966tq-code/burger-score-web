import type { BurgerReview } from '@/types';
import { ScoreDisplay } from '@/components/ScoreDisplay/ScoreDisplay';
import './ReviewCard.css';

interface ReviewCardProps {
  review: BurgerReview;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const { id, tasteScore, textureScore, visualScore, restaurantName, userName, createdAt, comment, imageUrl } = review;
  const averageScore = (
    (tasteScore + textureScore + visualScore) /
    3
  );
  const formattedScore = averageScore.toFixed(1);

  return (
    <article className="review-card">
      <header className="review-card__header">
        <div className="review-card__user-info">
          <h3 className="review-card__restaurant-name">{restaurantName}</h3>
          <p className="review-card__user-name">
            Reviewed by <strong>{userName}</strong>
          </p>
        </div>
        <output 
          name="average-score" 
          htmlFor={`taste-${id} texture-${id} visual-${id}`}
          aria-label={`Average score: ${formattedScore} out of 5`}
        >
          <ScoreDisplay 
            score={averageScore} 
          />
        </output>
      </header>
      
      <div className="review-card__scores">
        <dl className="review-card__score-list">
          <div className="review-card__score-item">
            <dt>Taste</dt>
            <dd>
              <ScoreDisplay
                id={`taste-${id}`}
                score={tasteScore}
                ariaLabel={`Taste score: ${tasteScore} out of 5`}
              />
            </dd>
          </div>
          <div className="review-card__score-item">
            <dt>Texture</dt>
            <dd>
              <ScoreDisplay
                id={`texture-${id}`}
                score={textureScore}
                ariaLabel={`Texture score: ${textureScore} out of 5`}
              />
            </dd>
          </div>
          <div className="review-card__score-item">
            <dt>Visual</dt>
            <dd>
              <ScoreDisplay
                id={`visual-${id}`}
                score={visualScore}
                ariaLabel={`Visual score: ${visualScore} out of 5`}
              />
            </dd>
          </div>
        </dl>
      </div>

      {comment && (
        <div className="review-card__comment">
          <p>{comment}</p>
        </div>
      )}

      {imageUrl && (
        <div className="review-card__image">
          <img
            src={imageUrl}
            alt={`Burger from ${restaurantName} reviewed by ${userName}`}
            loading="lazy"
          />
        </div>
      )}

      <footer className="review-card__footer">
        <time dateTime={createdAt}>
          {new Date(createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </time>
      </footer>
    </article>
  );
}

