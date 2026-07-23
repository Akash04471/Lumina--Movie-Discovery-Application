import { motion } from 'framer-motion';
import { posters, type MovieData } from '../data/posters';
import { Play, Star, Search, Flame } from 'lucide-react';
import { useState } from 'react';

interface HeroProps {
  onSelectMovie: (movie: MovieData) => void;
}

export default function Hero({ onSelectMovie }: HeroProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const match = posters.find((p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (match) {
      onSelectMovie(match);
    } else {
      onSelectMovie(posters[0]);
    }
  };

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center pt-36 pb-20 md:pt-44 md:pb-28 px-6 overflow-hidden">
      {/* Dynamic Ambient Background Glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-red-600/15 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[120px]" />
      </div>

      {/* Floating Movie Collage Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden opacity-25 pointer-events-none">
        <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-6 p-10">
          {posters.map((movie, idx) => (
            <motion.div
              key={movie.id + idx}
              initial={{ y: 0 }}
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 6 + (idx % 3),
                repeat: Infinity,
                ease: 'easeInOut',
                delay: idx * 0.4,
              }}
              className="w-36 md:w-48 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-white/5"
              style={{
                transform: `rotate(${(idx % 2 === 0 ? 1 : -1) * (3 + (idx % 4))}deg)`,
              }}
            >
              <img
                src={movie.src}
                alt=""
                className="w-full h-full object-cover blur-[1px]"
              />
            </motion.div>
          ))}
        </div>
        {/* Gradient dark mask */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070a] via-[#07070a]/80 to-[#07070a]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span className="text-xs font-semibold uppercase tracking-widest text-white/80 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-red-500" />
              The Next Era of Movie Discovery
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] text-white mb-6"
        >
          Discover Your <br />
          <span className="text-gradient-red">Next Obsession</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed font-normal"
        >
          Explore curated masterpieces, trending blockbusters, and hidden cinematic gems with rich interactive insights and effortless watchlist tracking.
        </motion.p>

        {/* Interactive Search Bar & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full max-w-xl mb-12 flex flex-col sm:flex-row items-center gap-3"
        >
          <form onSubmit={handleSearchSubmit} className="relative w-full flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search movies, directors, genres..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/[0.05] border border-white/12 text-white placeholder-white/40 text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all backdrop-blur-md"
            />
          </form>
          
          <button
            onClick={() => onSelectMovie(posters[0])}
            className="w-full sm:w-auto btn-primary px-8 py-3.5 rounded-2xl text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <Play className="w-4 h-4 fill-white" />
            Explore Spotlight
          </button>
        </motion.div>

        {/* Quick Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-3 gap-6 md:gap-12 pt-8 border-t border-white/10 max-w-lg w-full"
        >
          <div>
            <div className="font-display text-2xl md:text-3xl font-extrabold text-white">500K+</div>
            <div className="text-xs uppercase tracking-wider text-white/50 mt-1">Catalog</div>
          </div>
          <div>
            <div className="font-display text-2xl md:text-3xl font-extrabold text-white flex items-center justify-center gap-1">
              4.9 <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            </div>
            <div className="text-xs uppercase tracking-wider text-white/50 mt-1">Rating</div>
          </div>
          <div>
            <div className="font-display text-2xl md:text-3xl font-extrabold text-white">100%</div>
            <div className="text-xs uppercase tracking-wider text-white/50 mt-1">Ad Free</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
