export type Game = {
  id: string;
  title: string;
  genre: string;
  platform: string[];
  price: number;
  originalPrice?: number;
  rating: number;
  image: string;
  description: string;
  releaseYear: number;
  publisher: string;
  featured?: boolean;
  tags: string[];
};

export type CartItem = {
  game: Game;
  quantity: number;
};
