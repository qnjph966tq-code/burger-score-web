import './ErrorMessage.css';

interface ErrorMessageProps {
  message: string;
  onDismiss?: () => void;
  'aria-live'?: 'polite' | 'assertive' | 'off';
}

export function ErrorMessage({
  message,
  onDismiss,
  'aria-live': ariaLive = 'assertive',
}: ErrorMessageProps) {
  return (
    <div
      className="error-message"
      role="alert"
      aria-live={ariaLive}
      aria-atomic="true"
    >
      <div className="error-message__content">
        <span className="error-message__icon" aria-hidden="true">
          ⚠️
        </span>
        <p className="error-message__text">{message}</p>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="error-message__dismiss"
          aria-label="Dismiss error message"
        >
          ×
        </button>
      )}
    </div>
  );
}

