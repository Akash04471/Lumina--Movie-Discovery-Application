import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { movies, type MovieData } from '../data/posters';
import { Star, Clock, Play, User, Plus, Check } from 'lucide-react';

interface FeaturedShowcaseProps {
  onSelectMovie: (movie: MovieData) => void;
}

export default function FeaturedShowcase({ onSelectMovie }: FeaturedShowcaseProps) {
  const [activeMovieId, setActiveMovieId] = useState(movies[0].id);
  const [inWatchlist, setInWatchlist] = useState<Record<string, boolean>>({});

  const activeMovie = movies.find((m) => m.id === activeMovieId) || movies[0];

  const toggleWatchlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setInWatchlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="showcase" className="relative py-24 md:py-36 px-6 bg-[#07070a] border-t border-white/5 overflow-hidden">
      {/* Dynamic Ambient Background Glow */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[400px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-white/70 text-xs font-semibold uppercase tracking-widest mb-3">
            Cinematic Spotlight
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Featured Masterpieces
          </h2>
          <p className="text-white/60 text-sm md:text-base mt-2">
            Select a film below to inspect detailed cinematic metadata.
          </p>
        </div>

        {/* Interactive Movie Selection Tabs */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {movies.slice(0, 5).map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveMovieId(m.id)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                activeMovieId === m.id
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 scale-105'
                  : 'bg-white/[0.04] border border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {m.title}
            </button>
          ))}
        </div>

        {/* Showcase Main Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMovie.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel rounded-3xl p-6 md:p-12 border border-white/10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center"
          >
            {/* Poster Card */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="relative group w-full max-w-sm aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-surface">
                <img
                  src={activeMovie.src}
                  alt={activeMovie.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Rating badge */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/10 flex items-center gap-1.5 text-xs font-bold text-white z-10 shadow-xl">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span>{activeMovie.rating}</span>
                  <span className="text-white/40">/ 10</span>
                </div>

                {/* Hover Play Button Overlay */}
                <div 
                  onClick={() => onSelectMovie(activeMovie)}
                  className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center text-white shadow-2xl transform group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 fill-white ml-1" />
                  </div>
                </div>
              </div>
            </div>

            {/* Movie Info */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                {/* Genres */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {activeMovie.genre.map((g) => (
                    <span
                      key={g}
                      className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-semibold text-white/80"
                    >
                      {g}
                    </span>
                  ))}
                </div>

                {/* Title & Tagline */}
                <h3 className="font-display text-3xl md:text-5xl font-extrabold text-white leading-tight mb-2">
                  {activeMovie.title}
                </h3>
                <p className="text-sm md:text-base text-red-500 font-medium italic mb-6">
                  "{activeMovie.tagline}"
                </p>

                {/* Metadata Row */}
                <div className="flex flex-wrap items-center gap-6 text-xs md:text-sm text-white/70 py-4 border-y border-white/10 mb-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-red-500" />
                    <span>{activeMovie.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-red-500" />
                    <span>Dir. {activeMovie.director}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="font-bold text-white">{activeMovie.rating} IMDb</span>
                  </div>
                </div>

                {/* Synopsis */}
                <p className="text-white/80 text-sm md:text-base leading-relaxed mb-6 font-normal">
                  {activeMovie.synopsis}
                </p>

                {/* Cast */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/40">Starring</span>
                  <div className="flex flex-wrap gap-2">
                    {activeMovie.cast.map((actor) => (
                      <span key={actor} className="text-xs text-white/70 bg-white/[0.04] px-3 py-1 rounded-lg border border-white/5">
                        {actor}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-white/10">
                <button
                  onClick={() => onSelectMovie(activeMovie)}
                  className="btn-primary px-8 py-3.5 rounded-2xl text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white" />
                  Inspect Full Details
                </button>

                <button
                  onClick={(e) => toggleWatchlist(activeMovie.id, e)}
                  className="btn-secondary px-6 py-3.5 rounded-2xl text-white font-semibold text-sm flex items-center gap-2 cursor-pointer"
                >
                  {inWatchlist[activeMovie.id] ? (
                    <>
                      <Check className="w-4 h-4 text-green-400" />
                      In Watchlist
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      Add to Watchlist
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
