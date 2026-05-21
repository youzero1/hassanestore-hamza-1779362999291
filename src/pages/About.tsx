import { Gamepad2, Heart, Shield, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center">
        <div className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-brand to-brand-dark items-center justify-center mb-6 shadow-lg shadow-brand/30">
          <Gamepad2 className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">
          About hassan<span className="text-brand-light">Estore</span>
        </h1>
        <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
          We're a passion-driven game store built by gamers, for gamers. Our mission is simple: bring the world's best games to every player, everywhere.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Heart,
            title: 'Curated with care',
            desc: 'Every title in our store is hand-picked. We focus on quality, variety, and unforgettable experiences.',
          },
          {
            icon: Zap,
            title: 'Instant delivery',
            desc: 'No waiting around. Your games are unlocked the moment your order is confirmed.',
          },
          {
            icon: Shield,
            title: 'Trusted & secure',
            desc: 'Bank-grade security, transparent pricing, and a no-hassle refund policy.',
          },
        ].map((f, i) => (
          <div key={i} className="bg-night-2 border border-night-3 rounded-2xl p-6">
            <f.icon className="w-7 h-7 text-brand-light" />
            <h3 className="text-white font-bold text-lg mt-4">{f.title}</h3>
            <p className="text-gray-400 text-sm mt-2">{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-gradient-to-br from-brand/20 to-night-2 border border-brand/30 rounded-2xl p-10 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white">Built for the gaming community</h2>
        <p className="mt-3 text-gray-300 max-w-2xl mx-auto">
          From AAA blockbusters to indie hidden gems, hassanEstore is where stories begin. Join hundreds of thousands of players leveling up their libraries.
        </p>
      </div>
    </div>
  );
}
