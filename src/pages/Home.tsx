import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Zap, Trophy } from 'lucide-react';
import { GAMES } from '@/lib/games';
import GameCard from '@/components/GameCard';

export default function Home() {
  const featured = GAMES.filter((g) => g.featured).slice(0, 3);
  const deals = GAMES.filter((g) => g.originalPrice).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand/20 via-night to-night" />
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(124,58,237,0.4), transparent 40%), radial-gradient(circle at 80% 70%, rgba(245,158,11,0.2), transparent 40%)'
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/20 border border-brand/40 text-brand-light text-xs font-medium mb-6">
              <Sparkles className="w-3 h-3" />
              Over 1,000+ games • Trusted by gamers worldwide
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight tracking-tight">
              Level up your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-light to-accent">gaming</span> library.
            </h1>
            <p className="mt-6 text-lg text-gray-400 max-w-2xl">
              Discover the latest blockbusters, hidden indie gems, and timeless classics. All in one place — at hassanEstore.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/store"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-dark text-white font-semibold rounded-lg shadow-lg shadow-brand/30 transition-all hover:scale-105"
              >
                Browse store
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-night-3 hover:bg-night-2 text-white font-semibold rounded-lg border border-night-3 transition-colors"
              >
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Trophy, label: 'Award-winning titles', value: '500+' },
            { icon: Zap, label: 'Instant digital delivery', value: '< 1 min' },
            { icon: Shield, label: 'Secure transactions', value: '100%' },
            { icon: Sparkles, label: 'Happy gamers', value: '250K+' },
          ].map((s, idx) => (
            <div key={idx} className="bg-night-2 border border-night-3 rounded-xl p-5">
              <s.icon className="w-6 h-6 text-brand-light mb-3" />
              <div className="text-2xl font-bold text-white">{s.value}</div>
              <div className="text-xs text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white">Featured Games</h2>
            <p className="text-gray-400 text-sm mt-1">Editor's picks you don't want to miss.</p>
          </div>
          <Link to="/store" className="text-brand-light hover:text-white text-sm font-medium inline-flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </div>
      </section>

      {/* Deals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white">Hot Deals</h2>
            <p className="text-gray-400 text-sm mt-1">Limited-time discounts on top titles.</p>
          </div>
          <Link to="/store" className="text-brand-light hover:text-white text-sm font-medium inline-flex items-center gap-1">
            See all deals <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {deals.map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </div>
      </section>
    </div>
  );
}
