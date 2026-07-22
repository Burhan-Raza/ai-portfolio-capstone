import { NavLink, Outlet } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';

function Layout() {
  const { cartCount, favorites } = useStore();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Movie Store</p>
          <NavLink to="/" className="brand-link">
            CineCart
          </NavLink>
        </div>
        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/movies">Movies</NavLink>
          <NavLink to="/favorites">Favorites ({favorites.length})</NavLink>
          <NavLink to="/cart">Cart ({cartCount})</NavLink>
        </nav>
      </header>

      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
