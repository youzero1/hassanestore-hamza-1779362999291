import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft, Tag, Calendar, Monitor, Building2 } from 'lucide-react';
import { GAMES } from '@/lib/games';
import { useCart } from '@/hooks/useCart';

export default function GameDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const game = GAMES.find((g) => g.id === id);

  if (!game) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-white">Game not found</h1>
        <p className="text-gray-400 mt-2">The game you're looking for doesn't exist.</p>
        <Link to="/store" className="inline-block mt-6 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white rounded-lg">
          Back to store
        </Link>
      </div>
    );
  }

  const hasDiscount = game.originalPrice && game.originalPrice > game.price;

  const handleBuyNow = () => {
    addToCart(game);
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 text-sm"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="relative rounded-2xl overflow-hidden border border-night-3 aspect-[16/10] bg-night-2">
          <img src={game.image} alt={game.title} className="w-full h-full object-cover" />
          {hasDiscount && (
            <span className="absolute top-4 left-4 bg-accent text-night text-sm font-bold px-3 py-1.5 rounded-md">
              -{Math.round(((game.originalPrice! - game.price) / game.originalPrice!) * 100)}% OFF
            </span>
          )}
        </div>

        <div>
          <span className="text-xs uppercase tracking-widest text-brand-light font-semibold">{game.genre}</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-2 leading-tight">{game.title}</h1>

          <div className="flex items-center gap-4 mt-3 text-sm text-gray-400">
            <span className="inline-flex items-center gap-1">
              <Star className="w-4 h-4 fill-accent text-accent" /> {game.rating} / 5
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-4 h-4" /> {game.releaseYear}
            </span>
            <span className="inline-flex items-center gap-1">
              <Building2 className="w-4 h-4" /> {game.publisher}
            </span>
          </div>

          <p className="text-gray-300 mt-6 leading-relaxed">{game.description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {game.tags.map((t) => (
              <span key={t} className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-night-3 border border-night-3 text-gray-300 rounded-md">
                <Tag className="w-3 h-3" /> {t}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-gray-400">
            <Monitor className="w-4 h-4" />
            <span>Available on:</span>
            <div className="flex gap-1.5">
              {game.platform.map((p) => (
                <span key={p} className="px-2 py-0.5 bg-brand/20 text-brand-light rounded text-xs font-medium">
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 p-6 bg-night-2 border border-night-3 rounded-2xl">
            <div className="flex items-end gap-3">
              {hasDiscount && (
                <span className="text-gray-500 line-through text-lg">
                  ${game.originalPrice!.toFixed(2)}
                </span>
              )}
              <span className="text-4xl font-extrabold text-white">${game.price.toFixed(2)}</span>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => addToCart(game)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-night-3 hover:bg-night text-white font-semibold rounded-lg border border-brand/40 hover:border-brand transition-colors"
              >
                <ShoppingCart className="w-5 h-5" /> Add to cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand hover:bg-brand-dark text-white font-semibold rounded-lg shadow-lg shadow-brand/30 transition-all"
              >
                Buy now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
