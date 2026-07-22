import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="empty-state">
      <h1>404</h1>
      <p>The page you are looking for disappeared into the void.</p>
      <Link to="/" className="primary-button">
        Go home
      </Link>
    </section>
  );
}

export default NotFoundPage;
