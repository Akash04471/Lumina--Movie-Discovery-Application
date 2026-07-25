import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { SearchBar } from '../components/SearchBar';
import { FilterChips } from '../components/FilterChips';
import { MovieGrid } from '../components/MovieGrid';
import { SkeletonGrid } from '../components/SkeletonCard';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import type { Movie } from '../types/movie';
import { fetchPopularMovies, searchMovies } from '../api';
import { useFavorites } from '../context/FavoritesContext';
import { Sparkles, TrendingUp, Film } from 'lucide-react';
import { fadeUp, staggerContainer } from '../utils/motion';

export const BrowsePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSort, setActiveSort] = useState('popularity.desc');
  const [activeGenre, setActiveGenre] = useState<number | null>(null);

  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState<number | undefined>(undefined);

  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { favoritesMap, toggleFavorite } = useFavorites();
  const prefersReducedMotion = useReducedMotion();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const spotlightRafRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll();
  const ambientGlowY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (prefersReducedMotion || !containerRef.current) return;
      const clientX = e.clientX;
      const clientY = e.clientY;
      if (spotlightRafRef.current !== null) return;
      spotlightRafRef.current = requestAnimationFrame(() => {
        if (containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect();
          containerRef.current.style.setProperty('--spotlight-x', `${clientX - rect.left}px`);
          containerRef.current.style.setProperty('--spotlight-y', `${clientY - rect.top}px`);
        }
        spotlightRafRef.current = null;
      });
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    return () => {
      if (spotlightRafRef.current !== null) cancelAnimationFrame(spotlightRafRef.current);
    };
  }, []);

  const loadMovies = useCallback(
    async (pageNum: number, query: string, append: boolean = false) => {
      try {
        if (!append) setIsLoading(true);
        else setIsLoadingMore(true);
        setError(null);

        const data = query.trim()
          ? await searchMovies(query.trim(), pageNum)
          : await fetchPopularMovies(pageNum);

        setTotalPages(data.total_pages);
        setTotalResults(data.total_results);

        let results = data.results;
        if (activeGenre !== null) {
          results = results.filter((m) => m.genre_ids?.includes(activeGenre));
        }

        if (append) setMovies((prev) => [...prev, ...results]);
        else setMovies(results);
      } catch (err: any) {
        console.error('Error fetching movies:', err);
        setError(err.message || 'Failed to load movies. Please check your connection.');
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    },
    [activeGenre]
  );

  useEffect(() => {
    setPage(1);
    loadMovies(1, searchQuery, false);
    document.title = searchQuery.trim()
      ? `Search "${searchQuery}" | Lumina`
      : 'Browse Movies | Lumina';
  }, [searchQuery, loadMovies]);

  useEffect(() => {
    if (isLoading || isLoadingMore || page >= totalPages) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoadingMore && page < totalPages) {
          const next = page + 1;
          setPage(next);
          loadMovies(next, searchQuery, true);
        }
      },
      { threshold: 0.2, rootMargin: '200px' }
    );
    const sentinel = sentinelRef.current;
    if (sentinel) observer.observe(sentinel);
    return () => { if (sentinel) observer.unobserve(sentinel); };
  }, [isLoading, isLoadingMore, page, totalPages, searchQuery, loadMovies]);

  const handleRetry = () => loadMovies(page, searchQuery, false);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-[#07070a] text-white flex flex-col grain-overlay selection:bg-red-600 selection:text-white relative overflow-hidden [--spotlight-x:50%] [--spotlight-y:30%]"
    >
      <Navbar />

      {/* Cursor spotlight */}
      {!prefersReducedMotion && (
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-50 transition-opacity duration-500"
          style={{
            background: `radial-gradient(600px circle at var(--spotlight-x) var(--spotlight-y), rgba(229,9,20,0.07), transparent 80%)`,
          }}
        />
      )}

      {/* Ambient drift */}
      <motion.div
        style={prefersReducedMotion ? {} : { y: ambientGlowY }}
        className="absolute inset-0 pointer-events-none z-0"
      >
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-red-600/8 rounded-full blur-[200px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-900/5 rounded-full blur-[150px]" />
      </motion.div>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-36 md:pt-44 pb-24 relative z-10 flex flex-col items-center justify-center text-center">

        {/* ─── Page Header ─── */}
        <motion.div
          variants={prefersReducedMotion ? {} : staggerContainer}
          initial="hidden"
          animate="visible"
          className="mb-12 flex flex-col items-center justify-center text-center gap-4 w-full max-w-3xl mx-auto"
        >
          <motion.div
            variants={prefersReducedMotion ? {} : fadeUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-white/80 text-xs font-semibold uppercase tracking-widest shadow-lg backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>Interactive Catalog</span>
          </motion.div>

          <motion.h1
            variants={prefersReducedMotion ? {} : fadeUp}
            className="text-3xl sm:text-5xl md:text-6xl font-black font-display tracking-tight text-white leading-tight text-center"
          >
            {searchQuery ? (
              <>
                Results for{' '}
                <span className="text-gradient-red font-black">"{searchQuery}"</span>
              </>
            ) : (
              <>
                Trending &{' '}
                <span className="text-gradient-red">Popular Movies</span>
              </>
            )}
          </motion.h1>

          <motion.p
            variants={prefersReducedMotion ? {} : fadeUp}
            className="text-white/55 text-sm sm:text-base max-w-xl mx-auto font-normal text-center"
          >
            {totalResults !== undefined && !isLoading
              ? `${totalResults.toLocaleString()} films available — filter by genre, rating, or release date.`
              : 'Discover trending releases, search 500,000+ films, and filter your favorite genres.'}
          </motion.p>

          {/* Stats pills */}
          {!isLoading && !error && movies.length > 0 && (
            <motion.div
              variants={prefersReducedMotion ? {} : fadeUp}
              className="flex items-center gap-3 flex-wrap justify-center mx-auto"
            >
              <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-semibold text-white/70">
                <Film className="w-3.5 h-3.5 text-red-500" />
                {movies.length} Loaded
              </span>
              <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-semibold text-white/70">
                <TrendingUp className="w-3.5 h-3.5 text-red-500" />
                Page {page} of {totalPages}
              </span>
            </motion.div>
          )}
        </motion.div>

        {/* ─── Sticky Search + Filter Container ─── */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="sticky top-20 md:top-24 z-30 w-full max-w-4xl mx-auto py-5 px-6 backdrop-blur-2xl bg-[#07070a]/90 mb-12 border border-white/10 shadow-2xl rounded-3xl flex flex-col gap-5 items-center justify-center"
        >
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search movies by title, keyword, or franchise…"
            resultCount={totalResults}
            isLoading={isLoading}
          />
          <FilterChips
            activeSort={activeSort}
            onSortChange={setActiveSort}
            activeGenre={activeGenre}
            onGenreChange={setActiveGenre}
          />
        </motion.div>

        {/* ─── Grid / State Area ─── */}
        <div className="w-full flex flex-col items-center justify-center min-h-[400px]">
          {isLoading ? (
            <SkeletonGrid count={12} />
          ) : error ? (
            <ErrorState message={error} onRetry={handleRetry} />
          ) : movies.length === 0 ? (
            <EmptyState query={searchQuery} onClearSearch={() => setSearchQuery('')} />
          ) : (
            <>
              <MovieGrid
                movies={movies}
                favoritesMap={favoritesMap}
                onToggleFavorite={(movie) => toggleFavorite(movie)}
              />

              {/* Infinite scroll sentinel */}
              <div ref={sentinelRef} className="py-14 flex justify-center items-center w-full">
                {isLoadingMore && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md shadow-2xl"
                  >
                    <div className="flex gap-1.5 items-center">
                      {[0, 150, 300].map((delay) => (
                        <span
                          key={delay}
                          className="w-2 h-2 rounded-full bg-red-500 animate-bounce"
                          style={{ animationDelay: `${delay}ms` }}
                        />
                      ))}
                    </div>
                    <span className="text-white/75 font-bold text-xs uppercase tracking-widest">
                      Loading More Movies
                    </span>
                  </motion.div>
                )}
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};
