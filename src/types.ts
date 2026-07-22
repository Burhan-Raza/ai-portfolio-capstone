export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: string[];
  rating: number;
  price: number;
  description: string;
  duration: string;
  image: string;
  featured: boolean;
};

export type CartItem = {
  movie: Movie;
  quantity: number;
};
