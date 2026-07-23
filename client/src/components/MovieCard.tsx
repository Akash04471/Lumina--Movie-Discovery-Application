import React from 'react';
import { motion } from 'framer-motion';
import { Star, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Movie } from '../types/movie';

interface MovieCardProps {
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: (movie: Movie, e: React.MouseEvent) => void;
  index?: number;
}

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  isFavorite,
  onToggleFavorite,
  index = 0,
}) => {
  const navigate = useNavigate();

  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : 'N/A';

  const rating = movie.vote_average
    ? movie.vote_average.toFixed(1)
    : 'N/A';

  const posterUrl = movie.poster_path
    ? (movie.poster_path.startsWith('/') ? `${TMDB_IMAGE_BASE}${movie.poster_path}` : movie.poster_path)
    : 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=600&auto=format&fit=crop';

  const handleCardClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(movie, e);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.4,
        delay: Math.min((index % 10) * 0.05, 0.3),
        ease: [0.16, 1, 0.3, 1],
      }}
      onClick={handleCardClick}
      className="group relative rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden cursor-pointer flex flex-col h-full hover:border-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-red-900/20"
    >
      {/* Poster Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-surface">
        <img
          src={posterUrl}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-transparent to-black/30 opacity-70 group-hover:opacity-40 transition-opacity duration-300" />

        {/* Rating Badge (Top Left) */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-1.5 shadow-lg">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-white tracking-wide">{rating}</span>
        </div>

        {/* Heart / Favorite Button (Top Right) */}
        <button
          onClick={handleHeartClick}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md border transition-all duration-300 z-10 cursor-pointer ${
            isFavorite
              ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/40 scale-105'
              : 'bg-black/50 border-white/20 text-white/70 hover:text-white hover:bg-black/80 hover:scale-110'
          }`}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            className={`w-4 h-4 transition-transform duration-300 ${
              isFavorite ? 'fill-white stroke-white scale-110' : 'stroke-current hover:scale-110'
            }`}
          />
        </button>
      </div>

      {/* Title & Metadata Area (Slides up slightly on hover) */}
      <div className="p-4 flex flex-col flex-1 justify-between bg-gradient-to-b from-transparent to-[#07070a]/90 group-hover:-translate-y-1 transition-transform duration-300">
        <div>
          <h3 className="font-semibold text-sm sm:text-base text-white group-hover:text-red-400 transition-colors line-clamp-1">
            {movie.title}
          </h3>
          <p className="text-xs text-white/50 mt-1 font-medium">{releaseYear}</p>
        </div>
      </div>
    </motion.div>
  );
};
