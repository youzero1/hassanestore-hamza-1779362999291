import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/hooks/useCart';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-night-2 border border-night-3 flex items-center justify-center mb-6">
          <ShoppingBag className="w-9 h-9 text-gray-500" />
        </div>
        <h1 className="text-3xl font-bold text-white">Your cart is empty</h1>
        <p className="text-gray-400 mt-2">Looks like you haven't added any games yet.</p>
        <Link to="/store" className="inline-flex items-center gap-2 mt-6 px-5 py-3 bg-brand hover:bg-brand-dark text-white font-semibold rounded-lg">
          Browse store <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const subtotal = totalPrice;
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleCheckout = () => {
    alert('Checkout coming soon! This is a demo store.');
    clearCart();
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-4xl font-bold text-white mb-8">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.game.id}
              className="bg-night-2 border border-night-3 rounded-xl p-4 flex gap-4 items-center"
            >
              <Link to={`/game/${item.game.id}`} className="shrink-0">
                <img
                  src={item.game.image}
                  alt={item.game.title}
                  className="w-24 h-24 object-cover rounded-lg"
                />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/game/${item.game.id}`} className="text-white font-semibold hover:text-brand-light truncate block">
                  {item.game.title}
                </Link>
                <p className="text-xs text-gray-500 mt-0.5">{item.game.genre} • {item.game.publisher}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.game.id, item.quantity - 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-md bg-night-3 hover:bg-brand text-white"
                    aria-label="Decrease"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-8 text-center text-white font-medium">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.game.id, item.quantity + 1)}
                    className="w-7 h-7 flex items-center justify-center rounded-md bg-night-3 hover:bg-brand text-white"
                    aria-label="Increase"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
              <div className="text-right flex flex-col items-end gap-2">
                <span className="text-white font-bold">
                  ${(item.game.price * item.quantity).toFixed(2)}
                </span>
                <button
                  onClick={() => removeFromCart(item.game.id)}
                  className="text-gray-500 hover:text-red-400 p-1"
                  aria-label="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          <button
            onClick={clearCart}
            className="text-sm text-gray-500 hover:text-red-400"
          >
            Clear cart
          </button>
        </div>

        <aside className="bg-night-2 border border-night-3 rounded-2xl p-6 h-fit sticky top-20">
          <h2 className="text-xl font-bold text-white">Order Summary</h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between text-gray-300">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Delivery</span>
              <span className="text-green-400">Instant • Free</span>
            </div>
            <div className="border-t border-night-3 pt-3 flex justify-between text-white font-bold text-lg">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <button
            onClick={handleCheckout}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand hover:bg-brand-dark text-white font-semibold rounded-lg shadow-lg shadow-brand/30 transition-colors"
          >
            Checkout <ArrowRight className="w-4 h-4" />
          </button>
          <p className="mt-3 text-xs text-gray-500 text-center">
            Secure checkout. Your games delivered instantly.
          </p>
        </aside>
      </div>
    </div>
  );
}
