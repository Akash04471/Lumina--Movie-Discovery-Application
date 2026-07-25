import React, { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Movie } from '../types/movie';

interface MovieCardProps {
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: (movie: Movie, e: React.MouseEvent) => void;
  index?: number;
}

// Optimized thumbnail variant w342 for lower bandwidth & faster page load
const TMDB_THUMBNAIL_BASE = 'https://image.tmdb.org/t/p/w342';

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  isFavorite,
  onToggleFavorite,
  index = 0,
}) => {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  // 3D Magnetic Tilt State
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [burst, setBurst] = useState(false);

  // Throttling mousemove with requestAnimationFrame
  const rafId = useRef<number | null>(null);

  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : 'N/A';

  const rawRating = movie.vote_average || 0;
  const ratingText = rawRating ? rawRating.toFixed(1) : 'N/A';

  // Circular progress math (0-10 rating to 0-100%)
  const percentage = Math.min(Math.max((rawRating / 10) * 100, 0), 100);
  const radius = 12;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const posterUrl = movie.poster_path
    ? (movie.poster_path.startsWith('/') ? `${TMDB_THUMBNAIL_BASE}${movie.poster_path}` : movie.poster_path)
    : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=600&auto=format&fit=crop';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const currentTarget = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafId.current !== null) return;

    rafId.current = requestAnimationFrame(() => {
      const rect = currentTarget.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const mouseX = clientX - rect.left;
      const mouseY = clientY - rect.top;

      const rY = ((mouseX / width) - 0.5) * 14; // max ~7 deg clamp
      const rX = ((mouseY / height) - 0.5) * -14;

      setRotateX(rX);
      setRotateY(rY);
      rafId.current = null;
    });
  };

  const handleMouseLeave = () => {
    if (rafId.current !== null) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
    setRotateX(0);
    setRotateY(0);
  };

  useEffect(() => {
    return () => {
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  const handleCardClick = () => {
    if ('startViewTransition' in document && !prefersReducedMotion) {
      (document as any).startViewTransition(() => {
        navigate(`/movie/${movie.id}`);
      });
    } else {
      navigate(`/movie/${movie.id}`);
    }
  };

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setBurst(true);
    setTimeout(() => setBurst(false), 600);
    onToggleFavorite(movie, e);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick();
    }
  };

  // Diagonal Wave Stagger Calculation (row_index * 60ms + col_index * 40ms)
  const cols = 6;
  const rowIndex = Math.floor(index / cols);
  const colIndex = index % cols;
  const diagonalStaggerDelay = Math.min(rowIndex * 0.06 + colIndex * 0.04, 0.45);

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: prefersReducedMotion ? 0 : diagonalStaggerDelay,
        ease: [0.16, 1, 0.3, 1],
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${movie.title}`}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      className="group relative rounded-2xl bg-[#0f0f16]/80 backdrop-blur-xl border border-white/10 overflow-hidden cursor-pointer flex flex-col h-full w-full hover:border-red-500/50 hover:shadow-2xl hover:shadow-red-950/40 focus-visible:outline-2 focus-visible:outline-red-500 focus-visible:outline-offset-2 transition-all duration-500 will-change-transform"
    >
      {/* Animated Gradient Border Overlay on Hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-red-600/30 via-transparent to-amber-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />

      <motion.div
        animate={prefersReducedMotion ? {} : { rotateX, rotateY }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        className="flex flex-col h-full w-full relative z-10"
      >
        {/* Poster Container with Ken-Burns slow zoom */}
        <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#07070a]">
          <img
            src={posterUrl}
            alt={`Poster for ${movie.title}`}
            loading="lazy"
            style={{ viewTransitionName: `poster-${movie.id}` }}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
              prefersReducedMotion ? '' : 'group-hover:scale-108'
            }`}
          />

          {/* Scrim Gradient Overlay for Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-transparent to-black/40 opacity-85 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />

          {/* Circular Progress Ring Rating Badge (Top Left) */}
          <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 flex items-center gap-2 shadow-xl">
            <div className="relative w-7 h-7 flex items-center justify-center">
              <svg className="w-7 h-7 transform -rotate-90">
                <circle
                  cx="14"
                  cy="14"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="text-white/15"
                  fill="transparent"
                />
                <circle
                  cx="14"
                  cy="14"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className={rawRating >= 7.5 ? 'text-emerald-400' : rawRating >= 5 ? 'text-amber-400' : 'text-red-500'}
                  fill="transparent"
                />
              </svg>
              <span className="absolute text-[10px] font-extrabold text-white">
                {ratingText}
              </span>
            </div>
          </div>

          {/* Favorite Heart Button with Particle Burst (Top Right) */}
          <button
            onClick={handleHeartClick}
            className={`absolute top-3 right-3 min-w-[44px] min-h-[44px] p-2.5 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-300 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-red-500 ${
              isFavorite
                ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/50 scale-105'
                : 'bg-black/50 border-white/20 text-white/70 hover:text-white hover:bg-black/80 hover:scale-110'
            }`}
            aria-label={isFavorite ? `Remove ${movie.title} from favorites` : `Add ${movie.title} to favorites`}
          >
            <motion.div animate={burst && !prefersReducedMotion ? { scale: [1, 1.35, 0.9, 1] } : {}} transition={{ duration: 0.4 }}>
              <Heart
                className={`w-4 h-4 transition-transform duration-300 ${
                  isFavorite ? 'fill-white stroke-white scale-110' : 'stroke-current hover:scale-110'
                }`}
              />
            </motion.div>

            {/* Particle Burst Dots */}
            <AnimatePresence>
              {burst && !prefersReducedMotion && (
                <>
                  {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                    const rad = (angle * Math.PI) / 180;
                    const x = Math.cos(rad) * 22;
                    const y = Math.sin(rad) * 22;
                    return (
                      <motion.span
                        key={i}
                        initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                        animate={{ x, y, scale: 0, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                        className="absolute w-1.5 h-1.5 rounded-full bg-red-500 pointer-events-none"
                      />
                    );
                  })}
                </>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Title & Metadata Area */}
        <div className="p-4 flex flex-col flex-1 justify-between bg-gradient-to-b from-transparent to-[#07070a]/95 group-hover:-translate-y-1 transition-transform duration-300">
          <div>
            <h3 className="font-semibold text-sm sm:text-base text-white group-hover:text-red-400 transition-colors line-clamp-1">
              {movie.title}
            </h3>
            <p className="text-xs text-white/50 mt-1 font-medium">{releaseYear}</p>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
};
