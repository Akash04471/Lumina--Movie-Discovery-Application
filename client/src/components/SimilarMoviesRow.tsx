import React from 'react';
import { MovieCard } from './MovieCard';
import type { Movie } from '../types/movie';

interface SimilarMoviesRowProps {
  movies: Movie[];
  favoritesMap: Record<number, boolean>;
  onToggleFavorite: (movie: Movie, e: React.MouseEvent) => void;
}

export const SimilarMoviesRow: React.FC<SimilarMoviesRowProps> = ({
  movies,
  favoritesMap,
  onToggleFavorite,
}) => {
  if (!movies || movies.length === 0) return null;

  return (
    <div className="space-y-4 pt-4">
      <h3 className="text-xl font-bold font-display text-white tracking-tight flex items-center gap-2">
        You Might Also Like
      </h3>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-white/10 snap-x snap-mandatory">
        {movies.slice(0, 12).map((movie, index) => (
          <div key={movie.id} className="flex-none w-44 sm:w-52 snap-start">
            <MovieCard
              movie={movie}
              isFavorite={!!favoritesMap[movie.id]}
              onToggleFavorite={onToggleFavorite}
              index={index}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
