import { Gamepad2, Twitter, Github, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-night-2 border-t border-night-3 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                hassan<span className="text-brand-light">Estore</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              Your premier destination for the latest and greatest in gaming. Discover, play, and own your favorite titles across every platform.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="p-2 rounded-lg bg-night-3 text-gray-400 hover:text-brand-light transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-night-3 text-gray-400 hover:text-brand-light transition-colors" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-night-3 text-gray-400 hover:text-brand-light transition-colors" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/store" className="hover:text-brand-light">All Games</a></li>
              <li><a href="/store" className="hover:text-brand-light">New Releases</a></li>
              <li><a href="/store" className="hover:text-brand-light">Best Sellers</a></li>
              <li><a href="/store" className="hover:text-brand-light">Deals</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/about" className="hover:text-brand-light">About</a></li>
              <li><a href="#" className="hover:text-brand-light">Careers</a></li>
              <li><a href="#" className="hover:text-brand-light">Support</a></li>
              <li><a href="#" className="hover:text-brand-light">Privacy</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-night-3 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} hassanEstore. All rights reserved. Built for gamers, by gamers.
        </div>
      </div>
    </footer>
  );
}
