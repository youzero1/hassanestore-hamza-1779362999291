import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import type { Game } from '@/types';
import { useCart } from '@/hooks/useCart';

type GameCardProps = {
  game: Game;
};

export default function GameCard({ game }: GameCardProps) {
  const { addToCart } = useCart();
  const hasDiscount = game.originalPrice && game.originalPrice > game.price;
  const discount = hasDiscount
    ? Math.round(((game.originalPrice! - game.price) / game.originalPrice!) * 100)
    : 0;

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(game);
  };

  return (
    <Link
      to={`/game/${game.id}`}
      className="group bg-night-2 rounded-xl overflow-hidden border border-night-3 hover:border-brand transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/20 flex flex-col"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-night-3">
        <img
          src={game.image}
          alt={game.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-accent text-night text-xs font-bold px-2 py-1 rounded-md">
            -{discount}%
          </span>
        )}
        <span className="absolute top-3 right-3 bg-night/80 backdrop-blur text-white text-xs font-medium px-2 py-1 rounded-md flex items-center gap-1">
          <Star className="w-3 h-3 fill-accent text-accent" />
          {game.rating}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] uppercase tracking-wider text-brand-light font-semibold">
            {game.genre}
          </span>
          <span className="text-gray-600">•</span>
          <span className="text-[10px] text-gray-500">{game.releaseYear}</span>
        </div>
        <h3 className="text-white font-bold text-lg leading-tight group-hover:text-brand-light transition-colors">
          {game.title}
        </h3>
        <p className="text-gray-400 text-xs mt-1 line-clamp-2 flex-1">
          {game.description}
        </p>

        <div className="flex items-center justify-between mt-4">
          <div className="flex flex-col">
            {hasDiscount && (
              <span className="text-xs text-gray-500 line-through">
                ${game.originalPrice!.toFixed(2)}
              </span>
            )}
            <span className="text-white font-bold text-lg">
              ${game.price.toFixed(2)}
            </span>
          </div>
          <button
            onClick={handleAdd}
            className="p-2 bg-brand hover:bg-brand-dark text-white rounded-lg transition-colors"
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Link>
  );
}
