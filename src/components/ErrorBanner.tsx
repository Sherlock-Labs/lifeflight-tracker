import "./ErrorBanner.css";

interface Props {
  error: string | null;
  isOffline: boolean;
  failureCount: number;
  onRetry: () => void;
}

export function ErrorBanner({ error, isOffline, failureCount, onRetry }: Props) {
  if (isOffline) {
    return (
      <div className="error-banner error-banner--offline" role="alert">
        <svg className="error-banner__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="1" y1="1" x2="23" y2="23"/>
          <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/>
          <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/>
          <path d="M10.71 5.05A16 16 0 0 1 22.56 9"/>
          <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/>
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
          <line x1="12" y1="20" x2="12.01" y2="20"/>
        </svg>
        <span className="error-banner__text">Offline — updates paused.</span>
      </div>
    );
  }

  if (!error) return null;

  const isPersistent = failureCount >= 5;

  return (
    <div className="error-banner error-banner--error" role="alert">
      <svg className="error-banner__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      <span className="error-banner__text">
        {isPersistent
          ? "Flight data temporarily unavailable. The API may be down."
          : "Unable to reach flight data. Retrying automatically."
        }
      </span>
      {!isPersistent && (
        <button className="error-banner__action" onClick={onRetry}>Retry</button>
      )}
    </div>
  );
}
