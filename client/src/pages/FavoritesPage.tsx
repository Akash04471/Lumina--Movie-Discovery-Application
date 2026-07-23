import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Film, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { MovieCard } from '../components/MovieCard';
import { SkeletonGrid } from '../components/SkeletonCard';
import { ErrorState } from '../components/ErrorState';
import { useFavorites } from '../context/FavoritesContext';
import type { Movie } from '../types/movie';

export const FavoritesPage: React.FC = () => {
  const navigate = useNavigate();
  const { favorites, favoritesMap, isLoading, error, toggleFavorite, refreshFavorites } = useFavorites();

  useEffect(() => {
    document.title = 'Your Favorites | Lumina Movies';
    return () => {
      document.title = 'Lumina — Movie Discovery Application';
    };
  }, []);

  // Map Favorite objects into Movie interface objects expected by MovieCard
  const favoriteMovies: Movie[] = favorites.map((fav) => ({
    id: fav.movieId,
    title: fav.title,
    poster_path: fav.posterPath || null,
  }));

  return (
    <div className="min-h-screen bg-[#07070a] text-white flex flex-col grain-overlay selection:bg-red-600 selection:text-white">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-32 pb-20 w-full">
        {/* Page Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 text-red-500 mb-2">
              <Heart className="w-4 h-4 fill-red-500" />
              <span className="text-xs font-bold uppercase tracking-widest">
                Saved Collection
              </span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white flex items-center gap-3">
              Your Favorites
              {!isLoading && (
                <span className="text-sm font-bold px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-400">
                  {favorites.length} {favorites.length === 1 ? 'movie' : 'movies'}
                </span>
              )}
            </h1>
          </div>

          <Link
            to="/browse"
            className="btn-secondary px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2 self-start sm:self-auto"
          >
            <Sparkles className="w-3.5 h-3.5 fill-white" />
            Explore More Movies
          </Link>
        </div>

        {/* State Rendering */}
        {isLoading ? (
          <SkeletonGrid count={8} />
        ) : error ? (
          <ErrorState
            title="Failed to sync favorites"
            message={error}
            onRetry={refreshFavorites}
          />
        ) : favoriteMovies.length === 0 ? (
          /* Empty Favorites State */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center p-8 sm:p-16 my-12 rounded-3xl bg-white/[0.02] border border-white/10 max-w-xl mx-auto text-center backdrop-blur-xl shadow-2xl"
          >
            <div className="w-20 h-20 rounded-3xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 mb-6 shadow-xl shadow-red-500/10">
              <Film className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-3 font-display">
              You haven't favorited any movies yet
            </h3>
            <p className="text-white/60 text-sm mb-8 leading-relaxed max-w-md">
              Start exploring the movie catalog and click the heart icon on any poster to build your personalized watch collection.
            </p>
            <button
              onClick={() => navigate('/browse')}
              className="btn-primary px-8 py-4 rounded-full text-xs font-extrabold uppercase tracking-wider text-white flex items-center gap-2 cursor-pointer shadow-lg"
            >
              Browse Catalog
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        ) : (
          /* Animated Favorites Grid */
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {favoriteMovies.map((movie, index) => (
                <motion.div
                  key={movie.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7, y: 20 }}
                  transition={{
                    opacity: { duration: 0.3 },
                    scale: { duration: 0.3 },
                    layout: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                  }}
                >
                  <MovieCard
                    movie={movie}
                    isFavorite={!!favoritesMap[movie.id]}
                    onToggleFavorite={(m) => toggleFavorite(m)}
                    index={index}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
