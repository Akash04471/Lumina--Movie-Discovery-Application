import { motion } from 'framer-motion';
import { movies, type MovieData } from '../data/posters';
import { Star, Play } from 'lucide-react';

interface PosterMarqueeProps {
  onSelectMovie: (movie: MovieData) => void;
}

export default function PosterMarquee({ onSelectMovie }: PosterMarqueeProps) {
  // Duplicate for seamless infinite loop
  const row1 = [...movies, ...movies, ...movies];
  const row2 = [...[...movies].reverse(), ...[...movies].reverse(), ...[...movies].reverse()];

  return (
    <section id="discover" className="relative py-24 md:py-36 bg-[#07070a] border-y border-white/5 overflow-hidden z-10">
      {/* Section Title */}
      <div className="max-w-7xl mx-auto px-6 mb-16 md:mb-20 text-center">
        <div className="inline-block px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest mb-3">
          Trending Now
        </div>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Endless Cinema Awaits
        </h2>
        <p className="text-white/60 text-sm md:text-base mt-2 max-w-xl mx-auto">
          Hover to pause. Click any poster to reveal full movie details, cast, and trailers.
        </p>
      </div>

      {/* Marquee Track Container with fixed bounds */}
      <div className="marquee-container space-y-6 md:space-y-8 relative z-10 overflow-hidden py-4">
        {/* Left & Right Fade Overlays */}
        <div className="absolute top-0 bottom-0 left-0 w-24 md:w-44 bg-gradient-to-r from-[#07070a] to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 md:w-44 bg-gradient-to-l from-[#07070a] to-transparent z-20 pointer-events-none" />

        {/* Row 1 - Left */}
        <div className="flex overflow-hidden">
          <div className="flex gap-5 animate-marquee-left shrink-0">
            {row1.map((movie, idx) => (
              <motion.div
                key={`r1-${movie.id}-${idx}`}
                onClick={() => onSelectMovie(movie)}
                whileHover={{ scale: 1.05, y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative w-44 md:w-56 aspect-[2/3] rounded-2xl overflow-hidden cursor-pointer group shrink-0 border border-white/10 shadow-xl bg-surface"
              >
                <img
                  src={movie.src}
                  alt={movie.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Rating Pill */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-1 text-xs font-bold text-white z-10">
                  <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  <span>{movie.rating}</span>
                </div>

                {/* Hover Details Mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 p-4 flex flex-col justify-end">
                  <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white mb-2 shadow-lg">
                    <Play className="w-4 h-4 fill-white ml-0.5" />
                  </div>
                  <h4 className="text-white font-bold text-sm leading-snug line-clamp-1">{movie.title}</h4>
                  <p className="text-white/60 text-xs mt-0.5">{movie.year} • {movie.genre[0]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Row 2 - Right */}
        <div className="flex overflow-hidden">
          <div className="flex gap-5 animate-marquee-right shrink-0">
            {row2.map((movie, idx) => (
              <motion.div
                key={`r2-${movie.id}-${idx}`}
                onClick={() => onSelectMovie(movie)}
                whileHover={{ scale: 1.05, y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative w-44 md:w-56 aspect-[2/3] rounded-2xl overflow-hidden cursor-pointer group shrink-0 border border-white/10 shadow-xl bg-surface"
              >
                <img
                  src={movie.src}
                  alt={movie.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Rating Pill */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-1 text-xs font-bold text-white z-10">
                  <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  <span>{movie.rating}</span>
                </div>

                {/* Hover Details Mask */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 p-4 flex flex-col justify-end">
                  <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white mb-2 shadow-lg">
                    <Play className="w-4 h-4 fill-white ml-0.5" />
                  </div>
                  <h4 className="text-white font-bold text-sm leading-snug line-clamp-1">{movie.title}</h4>
                  <p className="text-white/60 text-xs mt-0.5">{movie.year} • {movie.genre[0]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
