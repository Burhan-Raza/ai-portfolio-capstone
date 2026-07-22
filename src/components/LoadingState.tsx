type LoadingStateProps = {
  message?: string;
};

function LoadingState({ message = 'Loading your next favorite...' }: LoadingStateProps) {
  return (
    <section className="loading-card" role="status" aria-live="polite">
      <div className="spinner" />
      <p>{message}</p>
    </section>
  );
}

export default LoadingState;
