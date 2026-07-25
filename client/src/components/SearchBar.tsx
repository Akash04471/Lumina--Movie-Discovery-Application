import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Loader2 } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  resultCount?: number;
  isLoading?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search movies by title, actor, or keyword...',
  resultCount,
  isLoading = false,
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [displayCount, setDisplayCount] = useState<number | null>(resultCount ?? null);
  const animationFrameRef = useRef<number | null>(null);

  // Sync internal state if prop value changes externally
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  // Debounce input change by 400ms
  useEffect(() => {
    const handler = setTimeout(() => {
      if (inputValue !== value) {
        onChange(inputValue);
      }
    }, 400);

    return () => {
      clearTimeout(handler);
    };
  }, [inputValue, onChange, value]);

  // Number tween animation using requestAnimationFrame
  useEffect(() => {
    if (resultCount === undefined) {
      setDisplayCount(null);
      return;
    }

    const startValue = displayCount ?? 0;
    const endValue = resultCount;
    const duration = 400; // ms
    const startTime = performance.now();

    const animateNumber = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      // Ease out quad
      const easedProgress = progress * (2 - progress);
      const currentVal = Math.round(startValue + (endValue - startValue) * easedProgress);

      setDisplayCount(currentVal);

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animateNumber);
      }
    };

    animationFrameRef.current = requestAnimationFrame(animateNumber);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [resultCount]);

  const handleClear = () => {
    setInputValue('');
    onChange('');
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto flex flex-col items-center">
      <div className="relative flex items-center w-full group">
        {/* Animated Search Icon / Loading Spinner */}
        <div className="absolute left-5 pointer-events-none transition-colors group-focus-within:text-red-500 text-white/40 z-10">
          {isLoading ? (
            <Loader2 className="w-6 h-6 animate-spin text-red-500" />
          ) : (
            <Search className="w-6 h-6 transition-transform duration-300 group-focus-within:scale-110" />
          )}
        </div>

        {/* Glassmorphic Glowing Input */}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={placeholder}
          aria-label="Search movies catalog"
          className="w-full pl-14 pr-12 py-4 rounded-2xl bg-white/[0.04] border border-white/10 text-white placeholder-white/40 text-base lg:text-lg focus:outline-none focus:border-red-500/60 focus:bg-white/[0.08] focus:ring-4 focus:ring-red-500/20 backdrop-blur-2xl transition-all duration-300 shadow-2xl"
        />

        {inputValue && (
          <button
            onClick={handleClear}
            className="absolute right-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-red-500"
            aria-label="Clear search text"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Live Result Counter with rAF count-up animation & ARIA live region */}
      {inputValue && displayCount !== null && (
        <div
          aria-live="polite"
          aria-atomic="true"
          className="mt-3 text-xs font-semibold text-white/60 tracking-wider flex items-center gap-1.5"
        >
          <span>Found</span>
          <span className="text-red-400 font-bold px-2 py-0.5 rounded-full bg-red-500/10 border border-red-500/20">
            {displayCount.toLocaleString()}
          </span>
          <span>results for "{inputValue}"</span>
        </div>
      )}
    </div>
  );
};
