import './LoadingSpinner.css';

interface LoadingSpinnerProps {
  ariaLabel?: string;
}

export function LoadingSpinner({ ariaLabel = 'Loading' }: LoadingSpinnerProps) {
  return (
    <div className="loading-spinner" role="status" aria-label={ariaLabel}>
      <div className="loading-spinner__spinner" aria-hidden="true"></div>
      <span className="sr-only">{ariaLabel}</span>
    </div>
  );
}
