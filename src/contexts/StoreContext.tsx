import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { movies as movieSeed } from '../data/movies';
import type { CartItem, Movie } from '../types';

type StoreContextType = {
  movies: Movie[];
  favorites: Movie[];
  cart: CartItem[];
  addToCart: (movie: Movie) => void;
  removeFromCart: (movieId: number) => void;
  updateQuantity: (movieId: number, quantity: number) => void;
  toggleFavorite: (movie: Movie) => void;
  isFavorite: (movieId: number) => boolean;
  cartCount: number;
  cartTotal: number;
  clearCart: () => void;
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const readStorage = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Movie[]>(() => readStorage<Movie[]>('cinecart-favorites', []));
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>('cinecart-cart', []));

  useEffect(() => {
    window.localStorage.setItem('cinecart-favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    window.localStorage.setItem('cinecart-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (movie: Movie) => {
    setCart((current) => {
      const existing = current.find((item) => item.movie.id === movie.id);
      if (existing) {
        return current.map((item) =>
          item.movie.id === movie.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { movie, quantity: 1 }];
    });
  };

  const removeFromCart = (movieId: number) => {
    setCart((current) => current.filter((item) => item.movie.id !== movieId));
  };

  const updateQuantity = (movieId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(movieId);
      return;
    }

    setCart((current) =>
      current.map((item) => (item.movie.id === movieId ? { ...item, quantity } : item))
    );
  };

  const toggleFavorite = (movie: Movie) => {
    setFavorites((current) => {
      const exists = current.some((item) => item.id === movie.id);
      return exists ? current.filter((item) => item.id !== movie.id) : [...current, movie];
    });
  };

  const isFavorite = (movieId: number) => favorites.some((item) => item.id === movieId);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.movie.price * item.quantity, 0),
    [cart]
  );

  const clearCart = () => setCart([]);

  const value = useMemo<StoreContextType>(
    () => ({
      movies: movieSeed,
      favorites,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      toggleFavorite,
      isFavorite,
      cartCount,
      cartTotal,
      clearCart,
    }),
    [favorites, cart, cartCount, cartTotal]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return context;
}
