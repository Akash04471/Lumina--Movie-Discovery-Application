import React from 'react';
import { MovieCard } from './MovieCard';
import type { Movie } from '../types/movie';

interface MovieGridProps {
  movies: Movie[];
  favoritesMap: Record<number, boolean>;
  onToggleFavorite: (movie: Movie, e: React.MouseEvent) => void;
}

export const MovieGrid: React.FC<MovieGridProps> = ({
  movies,
  favoritesMap,
  onToggleFavorite,
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
      {movies.map((movie, index) => (
        <MovieCard
          key={`${movie.id}-${index}`}
          movie={movie}
          isFavorite={!!favoritesMap[movie.id]}
          onToggleFavorite={onToggleFavorite}
          index={index}
        />
      ))}
    </div>
  );
};
