import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Clock, User, Film, Heart, Play, Share2 } from 'lucide-react';
import type { MovieData } from '../data/posters';
import { useState } from 'react';

interface MovieModalProps {
  movie: MovieData | null;
  onClose: () => void;
}

export default function MovieModal({ movie, onClose }: MovieModalProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  if (!movie) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-[#0f0f16] border border-white/10 rounded-3xl shadow-2xl overflow-hidden z-10 my-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-black/80 transition-all"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Poster side */}
            <div className="md:col-span-5 relative min-h-[320px] md:min-h-[480px]">
              <img
                src={movie.src}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f16] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0f0f16]" />
              
              {/* Rating pill */}
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-1.5 text-xs font-bold text-white">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span>{movie.rating}</span>
                <span className="text-white/40">/ 10</span>
              </div>
            </div>

            {/* Info side */}
            <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between">
              <div>
                {/* Genres */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {movie.genre.map((g) => (
                    <span
                      key={g}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-white/70"
                    >
                      {g}
                    </span>
                  ))}
                </div>

                {/* Title & Tagline */}
                <h2 className="font-display text-2xl md:text-4xl font-extrabold text-white mb-1">
                  {movie.title}
                </h2>
                <p className="text-sm text-red-500 font-medium italic mb-4">
                  "{movie.tagline}"
                </p>

                {/* Meta stats */}
                <div className="flex items-center gap-6 text-xs text-white/60 mb-6 border-y border-white/10 py-3">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-red-500" />
                    <span>{movie.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Film className="w-4 h-4 text-red-500" />
                    <span>{movie.year}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-red-500" />
                    <span>{movie.director}</span>
                  </div>
                </div>

                {/* Synopsis */}
                <div className="mb-6">
                  <h4 className="text-xs uppercase tracking-widest text-white/40 font-semibold mb-2">
                    Synopsis
                  </h4>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {movie.synopsis}
                  </p>
                </div>

                {/* Cast */}
                <div className="mb-6">
                  <h4 className="text-xs uppercase tracking-widest text-white/40 font-semibold mb-2">
                    Starring
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {movie.cast.map((actor) => (
                      <span key={actor} className="text-xs text-white/70 bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
                        {actor}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => alert(`Playing trailer for ${movie.title}`)}
                  className="flex-1 btn-primary py-3 px-5 rounded-xl flex items-center justify-center gap-2 text-sm font-bold text-white cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white" />
                  Watch Trailer
                </button>
                
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    isFavorite
                      ? 'bg-red-500/20 border-red-500 text-red-500'
                      : 'bg-white/5 border-white/10 text-white/70 hover:text-white'
                  }`}
                  title={isFavorite ? 'Remove from Watchlist' : 'Add to Watchlist'}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500' : ''}`} />
                </button>

                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    alert('Link copied to clipboard!');
                  }}
                  className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white transition-all cursor-pointer"
                  title="Share"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
