import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingState from '../components/LoadingState';
import { useStore } from '../contexts/StoreContext';

function HomePage() {
  const { movies, favorites, addToCart, toggleFavorite, isFavorite } = useStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 500);
    return () => window.clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingState message="Preparing the latest releases..." />;
  }

  const featuredMovies = movies.filter((movie) => movie.featured);

  return (
    <div className="space-y-8">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Curated for night owls</p>
          <h1>Discover your next favorite movie night pick.</h1>
          <p>
            Browse award-winning stories, hidden gems, and blockbuster favorites in a sleek,
            Netflix-inspired storefront.
          </p>
          <div className="hero-actions">
            <Link to="/movies" className="primary-button">
              Explore Movies
            </Link>
            <Link to="/favorites" className="secondary-button">
              View Favorites ({favorites.length})
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="section-heading">
          <h2>Featured Picks</h2>
          <Link to="/movies">See all</Link>
        </div>
        <div className="card-grid">
          {featuredMovies.map((movie) => (
            <article key={movie.id} className="movie-card">
              <img src={movie.image} alt={movie.title} />
              <div className="movie-card-body">
                <div className="movie-card-top">
                  <h3>{movie.title}</h3>
                  <button className="icon-button" onClick={() => toggleFavorite(movie)}>
                    {isFavorite(movie.id) ? '♥' : '♡'}
                  </button>
                </div>
                <p>{movie.description}</p>
                <div className="movie-meta">
                  <span>{movie.year}</span>
                  <span>{movie.duration}</span>
                  <span>{movie.rating.toFixed(1)} ★</span>
                </div>
                <div className="movie-footer">
                  <span>${movie.price.toFixed(2)}</span>
                  <button className="primary-button small" onClick={() => addToCart(movie)}>
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
