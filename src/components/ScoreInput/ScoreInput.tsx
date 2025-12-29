import './ScoreInput.css';
import { getScoreBackgroundColor } from '@/utils/scoreColors';

interface ScoreInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  id: string;
  required?: boolean;
  'aria-describedby'?: string;
}

export function ScoreInput({
  label,
  value,
  onChange,
  min = 1,
  max = 5,
  id,
  required = false,
  'aria-describedby': ariaDescribedBy,
}: ScoreInputProps) {
  const handleKeyDown = (event: React.KeyboardEvent, newValue: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onChange(newValue);
    }
  };

  const labelId = `${id}-label`;

  return (
    <div className="score-input">
      <label id={labelId} htmlFor={id} className="score-input__label">
        {label}
        {required && (
          <span className="score-input__required" aria-label="required">
            {' '}
            *
          </span>
        )}
      </label>
      <div
        className="score-input__container"
        role="group"
        aria-labelledby={labelId}
      >
        <input
          type="hidden"
          id={id}
          value={value}
          required={required}
          aria-describedby={ariaDescribedBy}
        />
        <div className="score-input__buttons">
          {Array.from({ length: max - min + 1 }, (_, i) => {
            const score = min + i;
            const isSelected = value === score;
            return (
              <button
                key={score}
                type="button"
                className={`score-input__button ${
                  isSelected ? 'score-input__button--selected' : ''
                }`}
                style={
                  isSelected
                    ? { backgroundColor: getScoreBackgroundColor(score) }
                    : undefined
                }
                onClick={() => onChange(score)}
                onKeyDown={e => handleKeyDown(e, score)}
                aria-pressed={isSelected}
                aria-label={`${label} score: ${score} out of ${max}`}
              >
                {score}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
