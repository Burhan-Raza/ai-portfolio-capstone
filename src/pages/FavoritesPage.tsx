import { Link } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';

function FavoritesPage() {
  const { favorites, addToCart, toggleFavorite, isFavorite } = useStore();

  if (favorites.length === 0) {
    return (
      <section className="empty-state">
        <h1>No favorites yet</h1>
        <p>Start saving titles you want to revisit.</p>
        <Link to="/movies" className="primary-button">
          Browse movies
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-8">
      <section className="hero-card compact">
        <div>
          <p className="eyebrow">Saved for later</p>
          <h1>Your favorite picks are ready whenever you are.</h1>
        </div>
      </section>
      <section className="card-grid">
        {favorites.map((movie) => (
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
              <div className="movie-footer">
                <span>${movie.price.toFixed(2)}</span>
                <button className="primary-button small" onClick={() => addToCart(movie)}>
                  Add to cart
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default FavoritesPage;
