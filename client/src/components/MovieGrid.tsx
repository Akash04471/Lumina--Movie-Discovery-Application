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
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:gap-8 w-full max-w-7xl mx-auto justify-center items-stretch">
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
