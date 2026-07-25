import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Heart, Sparkles, Film, ArrowRight, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { MovieCard } from '../components/MovieCard';
import { SkeletonGrid } from '../components/SkeletonCard';
import { ErrorState } from '../components/ErrorState';
import { useFavorites } from '../context/FavoritesContext';
import type { Movie } from '../types/movie';
import { fadeUp, staggerContainer } from '../utils/motion';

export const FavoritesPage: React.FC = () => {
  const navigate = useNavigate();
  const { favorites, favoritesMap, isLoading, error, toggleFavorite, refreshFavorites } = useFavorites();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = 'Your Favorites | Lumina Movies';
    return () => { document.title = 'Lumina — Movie Discovery Application'; };
  }, []);

  const favoriteMovies: Movie[] = favorites.map((fav) => ({
    id: fav.movieId,
    title: fav.title,
    poster_path: fav.posterPath || null,
  }));

  return (
    <div className="min-h-screen bg-[#07070a] text-white flex flex-col grain-overlay selection:bg-red-600 selection:text-white relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-red-600/8 rounded-full blur-[180px] pointer-events-none z-0" />

      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-36 md:pt-44 pb-24 w-full relative z-10">

        {/* ─── Page Header ─── */}
        <motion.div
          variants={prefersReducedMotion ? {} : staggerContainer}
          initial="hidden"
          animate="visible"
          className="mb-14 flex flex-col items-center justify-center text-center gap-5 border-b border-white/10 pb-10 w-full"
        >
          <motion.div
            variants={prefersReducedMotion ? {} : fadeUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/10 border border-red-500/20 text-red-400 shadow-lg"
          >
            <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
            <span className="text-xs font-bold uppercase tracking-widest">Saved Collection</span>
          </motion.div>

          <motion.h1
            variants={prefersReducedMotion ? {} : fadeUp}
            className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white flex flex-wrap items-center justify-center gap-3"
          >
            Your{' '}
            <span className="text-gradient-red">Favorites</span>
            {!isLoading && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="text-sm font-bold px-4 py-1.5 rounded-full bg-red-600/20 border border-red-500/30 text-red-400"
              >
                {favorites.length} {favorites.length === 1 ? 'movie' : 'movies'}
              </motion.span>
            )}
          </motion.h1>

          <motion.p
            variants={prefersReducedMotion ? {} : fadeUp}
            className="text-white/55 text-sm sm:text-base max-w-lg mx-auto font-normal"
          >
            Your personal cinematic vault. Every film you've loved, saved in one place.
          </motion.p>

          <motion.div variants={prefersReducedMotion ? {} : fadeUp}>
            <Link
              to="/browse"
              className="btn-secondary px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-red-500 hover:border-white/25 transition-all duration-300"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Explore More Movies
            </Link>
          </motion.div>
        </motion.div>

        {/* ─── State Rendering ─── */}
        {isLoading ? (
          <SkeletonGrid count={8} />
        ) : error ? (
          <ErrorState
            title="Failed to sync favorites"
            message={error}
            onRetry={refreshFavorites}
          />
        ) : favoriteMovies.length === 0 ? (
          /* Empty State */
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center justify-center p-10 sm:p-20 my-8 rounded-3xl bg-white/[0.02] border border-white/10 max-w-lg mx-auto text-center backdrop-blur-xl shadow-2xl"
          >
            {/* Animated Icon */}
            <motion.div
              animate={prefersReducedMotion ? {} : { scale: [1, 1.08, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-24 h-24 rounded-3xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 mb-7 shadow-xl shadow-red-500/10"
            >
              <Film className="w-12 h-12" />
            </motion.div>

            <h3 className="text-2xl font-extrabold text-white mb-3 font-display">
              No favorites yet
            </h3>
            <p className="text-white/55 text-sm mb-8 leading-relaxed max-w-sm">
              Start exploring the movie catalog and click the{' '}
              <Heart className="inline w-3.5 h-3.5 text-red-500 fill-red-500" /> heart icon on
              any poster to build your personalized collection.
            </p>

            <div className="flex items-center justify-center gap-3 flex-wrap">
              <button
                onClick={() => navigate('/browse')}
                className="btn-primary px-8 py-3.5 rounded-full text-xs font-extrabold uppercase tracking-wider text-white flex items-center gap-2 cursor-pointer shadow-lg"
              >
                Browse Catalog
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Decorative stars */}
            <div className="flex gap-1 mt-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-500/40 fill-yellow-500/40" />
              ))}
            </div>
            <p className="text-xs text-white/30 mt-2">
              Join thousands of film lovers curating their collections
            </p>
          </motion.div>
        ) : (
          /* Favorites Grid */
          <motion.div
            layout
            variants={prefersReducedMotion ? {} : staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {favoriteMovies.map((movie, index) => (
                <motion.div
                  key={movie.id}
                  layout
                  initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.85, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.7, y: 20 }}
                  transition={{
                    opacity: { duration: 0.3 },
                    scale: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                    layout: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                    delay: index * 0.04,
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

      <Footer />
    </div>
  );
};
