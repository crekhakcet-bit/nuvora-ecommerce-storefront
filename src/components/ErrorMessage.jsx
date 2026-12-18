export default function ErrorMessage({
  title = 'Something went wrong',
  message = 'We could not load the requested data.',
  onRetry,
}) {
  return (
    <div className="state-box" role="alert">
      <h3 className="state-box-title">{title}</h3>
      <p className="state-box-text">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}
