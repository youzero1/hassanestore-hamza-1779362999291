import { Link, NavLink } from 'react-router-dom';
import { Gamepad2, ShoppingCart, Search } from 'lucide-react';
import clsx from 'clsx';
import { useCart } from '@/hooks/useCart';

export default function Header() {
  const { totalItems } = useCart();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    clsx(
      'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
      isActive
        ? 'bg-brand text-white'
        : 'text-gray-300 hover:bg-night-3 hover:text-white'
    );

  return (
    <header className="sticky top-0 z-40 bg-night-2/80 backdrop-blur-lg border-b border-night-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center shadow-lg shadow-brand/30 group-hover:scale-105 transition-transform">
              <Gamepad2 className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-lg font-bold text-white tracking-tight">
                hassan<span className="text-brand-light">Estore</span>
              </span>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">
                Premium Games
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/store" className={navLinkClass}>
              Store
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/store"
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-night-3 text-gray-400 hover:text-white transition-colors text-sm"
            >
              <Search className="w-4 h-4" />
              <span>Search games...</span>
            </Link>
            <Link
              to="/cart"
              className="relative p-2 rounded-lg bg-night-3 hover:bg-brand text-white transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-night text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
