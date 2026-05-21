import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { GAMES, GENRES, PLATFORMS } from '@/lib/games';
import GameCard from '@/components/GameCard';
import clsx from 'clsx';

export default function Store() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState<string>('All');
  const [platform, setPlatform] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');

  const filtered = useMemo(() => {
    let list = [...GAMES];
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.publisher.toLowerCase().includes(q) ||
          g.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (genre !== 'All') list = list.filter((g) => g.genre === genre);
    if (platform !== 'All') list = list.filter((g) => g.platform.includes(platform));

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        list.sort((a, b) => b.releaseYear - a.releaseYear);
        break;
      default:
        list.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    }
    return list;
  }, [query, genre, platform, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">Game Store</h1>
        <p className="text-gray-400 mt-2">Browse our full catalog. {filtered.length} games found.</p>
      </div>

      {/* Search & Sort */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={query}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
            placeholder="Search by title, publisher, or tag..."
            className="w-full pl-10 pr-4 py-2.5 bg-night-2 border border-night-3 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-brand transition-colors"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-gray-500" />
          <select
            value={sortBy}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSortBy(e.target.value)}
            className="px-3 py-2.5 bg-night-2 border border-night-3 rounded-lg text-white focus:outline-none focus:border-brand text-sm"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="rating">Top rated</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        <aside className="space-y-6">
          <div className="bg-night-2 border border-night-3 rounded-xl p-4">
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Genre</h3>
            <div className="space-y-1">
              <FilterChip label="All" active={genre === 'All'} onClick={() => setGenre('All')} />
              {GENRES.map((g) => (
                <FilterChip key={g} label={g} active={genre === g} onClick={() => setGenre(g)} />
              ))}
            </div>
          </div>

          <div className="bg-night-2 border border-night-3 rounded-xl p-4">
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Platform</h3>
            <div className="space-y-1">
              <FilterChip label="All" active={platform === 'All'} onClick={() => setPlatform('All')} />
              {PLATFORMS.map((p) => (
                <FilterChip key={p} label={p} active={platform === p} onClick={() => setPlatform(p)} />
              ))}
            </div>
          </div>
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div className="bg-night-2 border border-night-3 rounded-xl p-12 text-center">
              <p className="text-gray-400">No games match your filters.</p>
              <button
                onClick={() => {
                  setQuery('');
                  setGenre('All');
                  setPlatform('All');
                }}
                className="mt-4 px-4 py-2 bg-brand hover:bg-brand-dark text-white rounded-lg text-sm"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((g) => (
                <GameCard key={g.id} game={g} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type FilterChipProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

function FilterChip({ label, active, onClick }: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors',
        active
          ? 'bg-brand text-white font-medium'
          : 'text-gray-400 hover:text-white hover:bg-night-3'
      )}
    >
      {label}
    </button>
  );
}
