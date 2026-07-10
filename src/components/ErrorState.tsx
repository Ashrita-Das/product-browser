interface ErrorStateProps {
  message: string
  onRetry: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <section className="status-card" role="alert">
      <span className="status-icon" aria-hidden="true">!</span>
      <h2>Something went wrong</h2>
      <p>{message}</p>
      <button type="button" onClick={onRetry}>Try again</button>
    </section>
  )
}
