import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Movie, Favorite } from '../types/movie';
import { fetchFavorites, addFavorite as apiAddFavorite, removeFavorite as apiRemoveFavorite } from '../api';

interface FavoritesContextType {
  favorites: Favorite[];
  favoritesMap: Record<number, boolean>;
  isLoading: boolean;
  error: string | null;
  toggleFavorite: (movie: Movie | { id: number; title: string; poster_path?: string | null }) => Promise<void>;
  isFavorite: (movieId: number) => boolean;
  refreshFavorites: () => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [favoritesMap, setFavoritesMap] = useState<Record<number, boolean>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const refreshFavorites = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await fetchFavorites();
      setFavorites(data);

      const map: Record<number, boolean> = {};
      data.forEach((item) => {
        map[item.movieId] = true;
      });
      setFavoritesMap(map);
    } catch (err: any) {
      console.error('Failed to load favorites:', err);
      setError('Could not sync favorites list.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshFavorites();
  }, [refreshFavorites]);

  const isFavorite = useCallback(
    (movieId: number) => !!favoritesMap[movieId],
    [favoritesMap]
  );

  const toggleFavorite = useCallback(
    async (movie: Movie | { id: number; title: string; poster_path?: string | null }) => {
      const movieId = movie.id;
      const isFav = !!favoritesMap[movieId];

      // Optimistic state update
      setFavoritesMap((prev) => {
        const next = { ...prev };
        if (isFav) {
          delete next[movieId];
        } else {
          next[movieId] = true;
        }
        return next;
      });

      setFavorites((prev) => {
        if (isFav) {
          return prev.filter((item) => item.movieId !== movieId);
        } else {
          const newFavItem: Favorite = {
            movieId,
            title: movie.title,
            posterPath: movie.poster_path,
            addedAt: new Date().toISOString(),
          };
          return [newFavItem, ...prev];
        }
      });

      try {
        if (isFav) {
          await apiRemoveFavorite(movieId);
        } else {
          await apiAddFavorite({
            movieId,
            title: movie.title,
            posterPath: movie.poster_path,
          });
        }
      } catch (err) {
        console.error('Error updating favorite API:', err);
        // Rollback state on failure
        refreshFavorites();
      }
    },
    [favoritesMap, refreshFavorites]
  );

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        favoritesMap,
        isLoading,
        error,
        toggleFavorite,
        isFavorite,
        refreshFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = (): FavoritesContextType => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
