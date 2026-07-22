import { useMemo, useState } from 'react';
import { useStore } from '../contexts/StoreContext';

function MoviesPage() {
  const { movies, addToCart, toggleFavorite, isFavorite } = useStore();
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All');

  const genres = useMemo(() => ['All', ...Array.from(new Set(movies.flatMap((movie) => movie.genre)))], [movies]);

  const visibleMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesQuery = movie.title.toLowerCase().includes(query.toLowerCase());
      const matchesGenre = genre === 'All' || movie.genre.includes(genre);
      return matchesQuery && matchesGenre;
    });
  }, [genre, movies, query]);

  return (
    <div className="space-y-8">
      <section className="hero-card compact">
        <div>
          <p className="eyebrow">Library</p>
          <h1>Every title, searchable and sorted by mood.</h1>
        </div>
      </section>

      <section className="controls-card">
        <label className="search-field">
          <span>Search</span>
          <input
            type="text"
            placeholder="Search movies"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label className="search-field">
          <span>Genre</span>
          <select value={genre} onChange={(event) => setGenre(event.target.value)}>
            {genres.map((currentGenre) => (
              <option key={currentGenre} value={currentGenre}>
                {currentGenre}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section className="card-grid">
        {visibleMovies.map((movie) => (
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
              <div className="genre-row">
                {movie.genre.map((item) => (
                  <span key={item}>{item}</span>
                ))}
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
      </section>
    </div>
  );
}

export default MoviesPage;
