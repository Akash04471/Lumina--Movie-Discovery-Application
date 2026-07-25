import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { movies, type MovieData } from '../data/posters';
import { Star, Clock, Play, User, Plus, Check, Sparkles } from 'lucide-react';

interface FeaturedShowcaseProps {
  onSelectMovie: (movie: MovieData) => void;
}

export default function FeaturedShowcase({ onSelectMovie }: FeaturedShowcaseProps) {
  const [activeMovieId, setActiveMovieId] = useState(movies[0].id);
  const [inWatchlist, setInWatchlist] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeMovie = movies.find((m) => m.id === activeMovieId) || movies[0];

  const toggleWatchlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setInWatchlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const sectionScale = useTransform(scrollYProgress, [0, 0.4, 1], [0.95, 1, 0.97]);
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.3, 0.85, 1], [0.4, 1, 1, 0.5]);

  return (
    <section
      ref={sectionRef}
      id="showcase"
      className="relative py-28 md:py-40 px-6 bg-[#07070a] border-t border-white/5 overflow-hidden flex flex-col items-center justify-center text-center"
    >
      {/* Dynamic Ambient Background Glow */}
      <div className="absolute bottom-0 right-1/4 w-[650px] h-[450px] bg-red-600/10 rounded-full blur-[170px] pointer-events-none" />

      <motion.div
        style={prefersReducedMotion ? {} : { scale: sectionScale, opacity: sectionOpacity }}
        className="max-w-7xl mx-auto w-full flex flex-col items-center justify-center text-center relative z-10 will-change-transform"
      >
        {/* Header (Centered Axis) */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center text-center mb-12 w-full max-w-2xl"
        >
          <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/80 text-xs font-semibold uppercase tracking-widest mb-4 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>Cinematic Spotlight</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Featured <span className="text-gradient-red">Masterpieces</span>
          </h2>
          <p className="text-white/65 text-base sm:text-lg max-w-xl mx-auto font-normal">
            Select a film below to inspect detailed cinematic metadata.
          </p>
        </motion.div>

        {/* Interactive Movie Selection Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none max-w-full">
          {movies.slice(0, 5).map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveMovieId(m.id)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-red-500 ${
                activeMovieId === m.id
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 scale-105'
                  : 'bg-white/[0.04] border border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {m.title}
            </button>
          ))}
        </div>

        {/* Showcase Main Display (Centered Two-Column Block) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMovie.id}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel rounded-3xl p-6 sm:p-10 md:p-14 border border-white/10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center text-left w-full max-w-6xl mx-auto"
          >
            {/* Poster Card (Sticky Side) */}
            <div className="lg:col-span-5 relative flex justify-center lg:sticky lg:top-32">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative group w-full max-w-sm aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-surface"
              >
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
              </motion.div>
            </div>

            {/* Movie Info Details */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                {/* Genres */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {activeMovie.genre.map((g) => (
                    <span
                      key={g}
                      className="px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-semibold text-white/80"
                    >
                      {g}
                    </span>
                  ))}
                </div>

                {/* Title & Tagline */}
                <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-2">
                  {activeMovie.title}
                </h3>
                <p className="text-sm sm:text-base text-red-500 font-medium italic mb-6">
                  "{activeMovie.tagline}"
                </p>

                {/* Metadata Row */}
                <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-white/70 py-4 border-y border-white/10 mb-6">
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
                <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 font-normal">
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
                  className="btn-primary px-8 py-3.5 rounded-2xl text-white font-bold text-sm flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-red-500"
                >
                  <Play className="w-4 h-4 fill-white" />
                  Inspect Full Details
                </button>

                <button
                  onClick={(e) => toggleWatchlist(activeMovie.id, e)}
                  className="btn-secondary px-6 py-3.5 rounded-2xl text-white font-semibold text-sm flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-red-500"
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
      </motion.div>
    </section>
  );
}
