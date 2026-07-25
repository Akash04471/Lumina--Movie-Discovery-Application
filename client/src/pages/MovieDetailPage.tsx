import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Star, Heart, ArrowLeft, Calendar, Clock, Sparkles, TrendingUp } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CastRow } from '../components/CastRow';
import { SimilarMoviesRow } from '../components/SimilarMoviesRow';
import { MovieDetailSkeleton } from '../components/MovieDetailSkeleton';
import { ErrorState } from '../components/ErrorState';
import type { Movie } from '../types/movie';
import { fetchMovieDetails } from '../api';
import { useFavorites } from '../context/FavoritesContext';
import { staggerContainer, slideInLeft, slideInRight, viewportOnce } from '../utils/motion';

const TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280';
const TMDB_POSTER_BASE = 'https://image.tmdb.org/t/p/w500';
const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=600&auto=format&fit=crop';
const FALLBACK_BACKDROP = 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1600&auto=format&fit=crop';

export const MovieDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { favoritesMap, toggleFavorite } = useFavorites();

  const { scrollY } = useScroll();
  const backdropY = useTransform(scrollY, [0, 600], [0, 180]);
  const backdropOpacity = useTransform(scrollY, [0, 450], [1, 0.15]);
  const backdropScale = useTransform(scrollY, [0, 600], [1, 1.08]);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchMovieDetails(id);
        setMovie(data);
        document.title = data.title ? `${data.title} | Lumina Movies` : 'Lumina Movie Discovery';
      } catch (err: any) {
        console.error('Failed to fetch movie details:', err);
        setError(err.response?.data?.error || 'Movie not found or failed to load.');
      } finally {
        setIsLoading(false);
      }
    };
    load();
    window.scrollTo(0, 0);
    return () => { document.title = 'Lumina — Movie Discovery Application'; };
  }, [id]);

  if (isLoading) return <MovieDetailSkeleton />;

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-[#07070a] text-white flex flex-col justify-between">
        <Navbar />
        <main className="flex-1 pt-32 px-4 flex items-center justify-center">
          <ErrorState
            title="Movie Details Unavailable"
            message={error || 'We could not find the movie you were looking for.'}
            onRetry={() => navigate('/browse')}
          />
        </main>
        <Footer />
      </div>
    );
  }

  const isFav = !!favoritesMap[movie.id];
  const backdropUrl = movie.backdrop_path
    ? (movie.backdrop_path.startsWith('/') ? `${TMDB_BACKDROP_BASE}${movie.backdrop_path}` : movie.backdrop_path)
    : FALLBACK_BACKDROP;
  const posterUrl = movie.poster_path
    ? (movie.poster_path.startsWith('/') ? `${TMDB_POSTER_BASE}${movie.poster_path}` : movie.poster_path)
    : FALLBACK_POSTER;
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : null;
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
  const ratingNum = movie.vote_average ?? 0;
  const formatRuntime = (mins?: number | null) => {
    if (!mins) return null;
    return `${Math.floor(mins / 60)}h ${mins % 60}m`;
  };

  return (
    <div className="min-h-screen bg-[#07070a] text-white flex flex-col grain-overlay selection:bg-red-600 selection:text-white">
      <Navbar />

      {/* ─── Parallax Backdrop ─── */}
      <div className="relative w-full h-[55vh] sm:h-[70vh] overflow-hidden bg-black">
        <motion.div
          style={
            prefersReducedMotion
              ? {}
              : { y: backdropY, opacity: backdropOpacity, scale: backdropScale }
          }
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <img
            src={backdropUrl}
            alt={movie.title}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07070a]/85 via-transparent to-[#07070a]/30" />

        {/* Back Button */}
        <div className="absolute top-24 left-4 sm:left-8 lg:left-12 z-20">
          <button
            onClick={() => navigate('/browse')}
            className="px-4 py-2.5 rounded-full bg-black/60 border border-white/10 text-white/80 hover:text-white hover:bg-black/90 backdrop-blur-md flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-xl group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Browse
          </button>
        </div>

        {/* Title overlay on backdrop */}
        <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-8 lg:px-12 pb-8 max-w-7xl mx-auto">
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {movie.tagline && (
              <p className="text-sm text-red-400 italic font-medium mb-1 hidden sm:block">
                "{movie.tagline}"
              </p>
            )}
          </motion.div>
        </div>
      </div>

      {/* ─── Main Content (overlapping backdrop) ─── */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 -mt-40 sm:-mt-56 relative z-20 w-full pb-24">
        <motion.div
          variants={prefersReducedMotion ? {} : staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col md:flex-row gap-8 items-start mb-16"
        >
          {/* ─── Poster ─── */}
          <motion.div
            variants={prefersReducedMotion ? {} : slideInLeft}
            className="w-48 sm:w-64 md:w-72 aspect-[2/3] rounded-3xl bg-surface border border-white/15 overflow-hidden shrink-0 shadow-2xl shadow-black/50 group relative"
          >
            <img
              src={posterUrl}
              alt={movie.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Rating Badge on Poster */}
            <div className="absolute top-3 left-3 px-2.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 flex items-center gap-1.5 shadow-xl">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-white">{rating}</span>
            </div>
          </motion.div>

          {/* ─── Movie Info ─── */}
          <motion.div
            variants={prefersReducedMotion ? {} : slideInRight}
            className="flex-1 space-y-5 pt-2 md:pt-20"
          >
            {/* Title */}
            <div>
              <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white leading-tight">
                {movie.title}
              </h1>
              {movie.tagline && (
                <p className="text-sm sm:text-base text-white/55 italic mt-2 font-medium sm:hidden">
                  "{movie.tagline}"
                </p>
              )}
            </div>

            {/* Meta Row */}
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold">
              {releaseYear && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-white/70">
                  <Calendar className="w-4 h-4 text-red-500" />
                  <span>{releaseYear}</span>
                </div>
              )}
              {movie.runtime && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-white/70">
                  <Clock className="w-4 h-4 text-red-500" />
                  <span>{formatRuntime(movie.runtime)}</span>
                </div>
              )}
              <div className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border font-bold shadow-lg ${
                ratingNum >= 7.5
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-emerald-500/10'
                  : ratingNum >= 5
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 shadow-amber-500/10'
                  : 'bg-red-500/10 border-red-500/30 text-red-400 shadow-red-500/10'
              }`}>
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm">{rating}</span>
                <span className="text-[11px] opacity-60 font-normal">/ 10</span>
              </div>
              {(movie as any).vote_count && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-white/55 text-xs">
                  <TrendingUp className="w-3.5 h-3.5 text-red-500" />
                  <span>{((movie as any).vote_count as number).toLocaleString()} votes</span>
                </div>
              )}
            </div>

            {/* Genres */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-white/75 hover:bg-white/10 hover:text-white transition-colors cursor-default"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {/* Favorite Button */}
            <div className="pt-1">
              <button
                onClick={() => toggleFavorite(movie)}
                className={`px-8 py-4 rounded-2xl font-bold text-sm tracking-wide flex items-center gap-3 transition-all duration-300 shadow-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-red-500 ${
                  isFav
                    ? 'bg-red-600 border border-red-500 text-white shadow-red-600/40 hover:bg-red-700'
                    : 'btn-secondary text-white hover:border-red-500/50'
                }`}
              >
                <motion.div animate={isFav && !prefersReducedMotion ? { scale: [1, 1.3, 1] } : {}} transition={{ duration: 0.4 }}>
                  <Heart className={`w-5 h-5 transition-all duration-300 ${isFav ? 'fill-white stroke-white' : 'stroke-current'}`} />
                </motion.div>
                <span>{isFav ? 'In Your Favorites' : 'Add to Favorites'}</span>
              </button>
            </div>

            {/* Synopsis */}
            {movie.overview && (
              <div className="space-y-2 pt-4 border-t border-white/10">
                <h3 className="text-xs font-bold uppercase tracking-widest text-red-500 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Synopsis
                </h3>
                <p className="text-white/75 text-sm sm:text-base leading-relaxed font-normal">
                  {movie.overview}
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>

        {/* ─── Cast Section ─── */}
        {movie.credits?.cast && movie.credits.cast.length > 0 && (
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <CastRow cast={movie.credits.cast} />
          </motion.div>
        )}

        {/* ─── Similar Movies ─── */}
        {movie.similar?.results && movie.similar.results.length > 0 && (
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6 }}
          >
            <SimilarMoviesRow
              movies={movie.similar.results}
              favoritesMap={favoritesMap}
              onToggleFavorite={(m) => toggleFavorite(m)}
            />
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
};
