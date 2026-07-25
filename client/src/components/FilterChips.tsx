import React from 'react';
import { motion } from 'framer-motion';

interface FilterChipsProps {
  activeSort: string;
  onSortChange: (sort: string) => void;
  activeGenre: number | null;
  onGenreChange: (genreId: number | null) => void;
}

const GENRES = [
  { id: null, label: 'All Genres' },
  { id: 28, label: 'Action' },
  { id: 12, label: 'Adventure' },
  { id: 35, label: 'Comedy' },
  { id: 18, label: 'Drama' },
  { id: 878, label: 'Sci-Fi' },
  { id: 53, label: 'Thriller' },
  { id: 27, label: 'Horror' },
  { id: 10749, label: 'Romance' },
];

const SORT_OPTIONS = [
  { id: 'popularity.desc', label: 'Most Popular' },
  { id: 'vote_average.desc', label: 'Top Rated' },
  { id: 'release_date.desc', label: 'Newest Release' },
];

export const FilterChips: React.FC<FilterChipsProps> = ({
  activeSort,
  onSortChange,
  activeGenre,
  onGenreChange,
}) => {
  return (
    <div className="w-full flex flex-col items-center">
      {/* Horizontally Scrollable Container with Edge Fade Masks */}
      <div className="relative w-full max-w-4xl overflow-hidden">
        {/* Left & Right Edge Fade Gradient Overlay */}
        <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-[#07070a]/90 to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-[#07070a]/90 to-transparent z-10 pointer-events-none" />

        <div className="w-full flex items-center justify-start sm:justify-center gap-2 overflow-x-auto py-1 px-4 scrollbar-none snap-x snap-mandatory mx-auto">
          {/* Genre Chips */}
          {GENRES.map((g) => {
            const isActive = activeGenre === g.id;
            return (
              <button
                key={g.label}
                onClick={() => onGenreChange(g.id)}
                className="relative px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-red-500 snap-start select-none"
                aria-pressed={isActive}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeGenrePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-red-600 rounded-full border border-red-500 shadow-lg shadow-red-600/40 z-0"
                  />
                )}
                <span className={`relative z-10 ${isActive ? 'text-white' : 'text-white/70 hover:text-white'}`}>
                  {g.label}
                </span>
              </button>
            );
          })}

          <div className="h-6 w-[1px] bg-white/10 mx-2 shrink-0 hidden sm:block" />

          {/* Sort Chips */}
          {SORT_OPTIONS.map((s) => {
            const isActive = activeSort === s.id;
            return (
              <button
                key={s.id}
                onClick={() => onSortChange(s.id)}
                className="relative px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-red-500 snap-start select-none"
                aria-pressed={isActive}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSortPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-white rounded-full shadow-lg z-0"
                  />
                )}
                <span className={`relative z-10 ${isActive ? 'text-black font-extrabold' : 'text-white/50 hover:text-white'}`}>
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
