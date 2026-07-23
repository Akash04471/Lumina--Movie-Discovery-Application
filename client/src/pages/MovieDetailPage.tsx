import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star, Heart, ArrowLeft, Calendar, Clock, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CastRow } from '../components/CastRow';
import { SimilarMoviesRow } from '../components/SimilarMoviesRow';
import { MovieDetailSkeleton } from '../components/MovieDetailSkeleton';
import { ErrorState } from '../components/ErrorState';
import type { Movie } from '../types/movie';
import { fetchMovieDetails } from '../api';
import { useFavorites } from '../context/FavoritesContext';

const TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/w1280';
const TMDB_POSTER_BASE = 'https://image.tmdb.org/t/p/w500';
const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=600&auto=format&fit=crop';
const FALLBACK_BACKDROP = 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1600&auto=format&fit=crop';

export const MovieDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { favoritesMap, toggleFavorite } = useFavorites();

  // Parallax scroll effect for backdrop
  const { scrollY } = useScroll();
  const backdropY = useTransform(scrollY, [0, 500], [0, 150]);
  const backdropOpacity = useTransform(scrollY, [0, 400], [1, 0.2]);

  // Load Movie Details
  useEffect(() => {
    if (!id) return;

    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const movieData = await fetchMovieDetails(id);
        setMovie(movieData);

        // Update document title dynamically
        document.title = movieData.title
          ? `${movieData.title} | Lumina Movies`
          : 'Lumina Movie Discovery';
      } catch (err: any) {
        console.error('Failed to fetch movie details:', err);
        setError(err.response?.data?.error || 'Movie not found or failed to load.');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
    window.scrollTo(0, 0);

    return () => {
      document.title = 'Lumina — Movie Discovery Application';
    };
  }, [id]);

  if (isLoading) {
    return <MovieDetailSkeleton />;
  }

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

  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : null;

  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  const formatRuntime = (mins?: number | null) => {
    if (!mins) return null;
    const hours = Math.floor(mins / 60);
    const remainder = mins % 60;
    return `${hours}h ${remainder}m`;
  };

  return (
    <div className="min-h-screen bg-[#07070a] text-white flex flex-col grain-overlay selection:bg-red-600 selection:text-white">
      <Navbar />

      {/* Hero Backdrop Header with Parallax */}
      <div className="relative w-full h-[50vh] sm:h-[65vh] overflow-hidden bg-black">
        <motion.div
          style={{ y: backdropY, opacity: backdropOpacity }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={backdropUrl}
            alt={movie.title}
            className="w-full h-full object-cover object-center scale-105"
          />
        </motion.div>

        {/* Gradient overlays to smoothly transition into background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07070a]/90 via-transparent to-[#07070a]/40" />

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
      </div>

      {/* Overlapping Content Container */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 -mt-36 sm:-mt-48 relative z-20 w-full pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row gap-8 items-start mb-16"
        >
          {/* Movie Poster Card */}
          <div className="w-52 sm:w-72 aspect-[2/3] rounded-3xl bg-surface border border-white/15 overflow-hidden shrink-0 shadow-2xl shadow-red-950/20 group relative">
            <img
              src={posterUrl}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          {/* Detailed Info */}
          <div className="flex-1 space-y-6 pt-2">
            {/* Title & Tagline */}
            <div>
              <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-white leading-tight">
                {movie.title}
              </h1>
              {movie.tagline && (
                <p className="text-base sm:text-lg text-white/60 italic mt-2 font-medium">
                  "{movie.tagline}"
                </p>
              )}
            </div>

            {/* Meta Row: Release Date, Runtime, Rating */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/70 font-semibold">
              {releaseYear && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                  <Calendar className="w-4 h-4 text-red-500" />
                  <span>{releaseYear}</span>
                </div>
              )}

              {movie.runtime && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                  <Clock className="w-4 h-4 text-red-500" />
                  <span>{formatRuntime(movie.runtime)}</span>
                </div>
              )}

              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold shadow-lg shadow-amber-500/10">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="text-sm">{rating}</span>
                <span className="text-[11px] text-amber-400/60 font-normal">/ 10</span>
              </div>
            </div>

            {/* Genre Pills */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {/* Favorite CTA Button */}
            <div className="pt-2">
              <button
                onClick={() => toggleFavorite(movie)}
                className={`px-8 py-4 rounded-2xl font-bold text-sm tracking-wide flex items-center gap-3 transition-all duration-300 shadow-xl cursor-pointer ${
                  isFav
                    ? 'bg-red-600 border border-red-500 text-white shadow-red-600/40 hover:bg-red-700'
                    : 'btn-secondary text-white hover:border-red-500/50'
                }`}
              >
                <Heart
                  className={`w-5 h-5 transition-transform duration-300 ${
                    isFav ? 'fill-white stroke-white scale-110' : 'stroke-current'
                  }`}
                />
                <span>{isFav ? 'In Your Favorites' : 'Add to Favorites'}</span>
              </button>
            </div>

            {/* Overview / Synopsis */}
            {movie.overview && (
              <div className="space-y-2 pt-4 border-t border-white/10">
                <h3 className="text-xs font-bold uppercase tracking-widest text-red-500 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Synopsis
                </h3>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed font-normal">
                  {movie.overview}
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Cast Section */}
        {movie.credits?.cast && movie.credits.cast.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <CastRow cast={movie.credits.cast} />
          </motion.div>
        )}

        {/* Similar Movies Section */}
        {movie.similar?.results && movie.similar.results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
