import { createHashRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import { StoreProvider } from './contexts/StoreContext';
import CartPage from './pages/CartPage';
import FavoritesPage from './pages/FavoritesPage';
import HomePage from './pages/HomePage';
import MoviesPage from './pages/MoviesPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  const router = createHashRouter([
    {
      path: '/',
      element: <Layout />,
      errorElement: <NotFoundPage />,
      children: [
        { index: true, element: <HomePage /> },
        { path: 'movies', element: <MoviesPage /> },
        { path: 'favorites', element: <FavoritesPage /> },
        { path: 'cart', element: <CartPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ]);

  return (
    <StoreProvider>
      <RouterProvider router={router} />
    </StoreProvider>
  );
}

export default App;
