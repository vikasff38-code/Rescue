export default function Toast({ message, type = 'success', onClose }) {
  if (!message) {
    return null;
  }

  const isError = type === 'error';

  return (
    <div
      className={`toast toast-${isError ? 'error' : 'success'}`}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
    >
      <span className="toast-mark" aria-hidden="true">{isError ? '!' : '✓'}</span>
      <span className="toast-message">{message}</span>
      <button className="toast-close" type="button" onClick={onClose} aria-label="Dismiss notification">
        ✕
      </button>
    </div>
  );
}
