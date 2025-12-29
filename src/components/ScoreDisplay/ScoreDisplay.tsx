import './ScoreDisplay.css';
import { getScoreBackgroundColor } from '@/utils/scoreColors';

interface ScoreDisplayProps {
  score: number | string;
  label?: string;
  ariaLabel?: string;
  min?: number;
  max?: number;
  id?: string;
}

export function ScoreDisplay({
  score,
  label = '/ 5',
  id,
  ariaLabel,
}: ScoreDisplayProps) {
  const scoreText = typeof score === 'number' ? score.toFixed(1) : score;

  return (
    <div
      className="score-display"
      id={id}
      style={{ backgroundColor: getScoreBackgroundColor(score) }}
      aria-label={ariaLabel}
    >
      <span className="score-display__text">
        <span className="score-display__value">{scoreText}</span>
        <span className="score-display__label">{label}</span>
      </span>
    </div>
  );
}
