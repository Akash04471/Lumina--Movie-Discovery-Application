import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { SearchBar } from '../components/SearchBar';
import { MovieGrid } from '../components/MovieGrid';
import { SkeletonGrid } from '../components/SkeletonCard';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import type { Movie } from '../types/movie';
import { fetchPopularMovies, searchMovies } from '../api';
import { useFavorites } from '../context/FavoritesContext';

export const BrowsePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { favoritesMap, toggleFavorite } = useFavorites();

  // Intersection observer sentinel target
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Main fetch function for popular/search movies
  const loadMovies = useCallback(
    async (pageNum: number, query: string, append: boolean = false) => {
      try {
        if (!append) {
          setIsLoading(true);
        } else {
          setIsLoadingMore(true);
        }
        setError(null);

        let data;
        if (query.trim()) {
          data = await searchMovies(query.trim(), pageNum);
        } else {
          data = await fetchPopularMovies(pageNum);
        }

        setTotalPages(data.total_pages);
        if (append) {
          setMovies((prev) => [...prev, ...data.results]);
        } else {
          setMovies(data.results);
        }
      } catch (err: any) {
        console.error('Error fetching movies:', err);
        setError(err.message || 'Failed to load movies. Please check your connection.');
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    },
    []
  );

  // Trigger search/popular load when query changes
  useEffect(() => {
    setPage(1);
    loadMovies(1, searchQuery, false);
  }, [searchQuery, loadMovies]);

  // Infinite Scroll Observer Setup
  useEffect(() => {
    if (isLoading || isLoadingMore || page >= totalPages) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoadingMore && page < totalPages) {
          const nextPage = page + 1;
          setPage(nextPage);
          loadMovies(nextPage, searchQuery, true);
        }
      },
      { threshold: 0.2, rootMargin: '200px' }
    );

    const currentSentinel = sentinelRef.current;
    if (currentSentinel) {
      observer.observe(currentSentinel);
    }

    return () => {
      if (currentSentinel) {
        observer.unobserve(currentSentinel);
      }
    };
  }, [isLoading, isLoadingMore, page, totalPages, searchQuery, loadMovies]);

  const handleRetry = () => {
    loadMovies(page, searchQuery, false);
  };

  return (
    <div className="min-h-screen bg-[#07070a] text-white flex flex-col grain-overlay selection:bg-red-600 selection:text-white">
      {/* Navbar */}
      <Navbar />

      {/* Main Browse Section */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-28 pb-20 w-full">
        {/* Sticky Search Bar Header */}
        <div className="sticky top-20 z-30 py-4 backdrop-blur-xl bg-[#07070a]/80 mb-8 border-b border-white/5 shadow-2xl">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search movies by title, keyword, or franchise..."
          />
        </div>

        {/* Page Title & Heading */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-red-500 mb-1 block">
              Movie Discovery
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-white">
              {searchQuery ? (
                <>
                  Results for <span className="text-gradient-red font-black">"{searchQuery}"</span>
                </>
              ) : (
                'Trending & Popular Movies'
              )}
            </h1>
          </div>
          {!isLoading && movies.length > 0 && (
            <p className="text-xs text-white/50 font-medium">
              Showing {movies.length} movies
            </p>
          )}
        </div>

        {/* State Rendering */}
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

            {/* Infinite Scroll Sentinel / Loading More Indicator */}
            <div ref={sentinelRef} className="py-12 flex justify-center items-center">
              {isLoadingMore && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-3 text-red-500 font-medium text-sm"
                >
                  <div className="w-5 h-5 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                  <span>Loading more movies...</span>
                </motion.div>
              )}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
