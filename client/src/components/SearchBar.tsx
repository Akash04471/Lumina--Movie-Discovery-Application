import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search movies by title, actor, or keyword...',
}) => {
  const [inputValue, setInputValue] = useState(value);

  // Sync internal state if prop value changes externally (e.g. cleared)
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  // Debounce input change by 400ms before calling onChange prop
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

  const handleClear = () => {
    setInputValue('');
    onChange('');
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      <div className="relative flex items-center">
        <Search className="absolute left-5 w-6 h-6 text-white/40 pointer-events-none transition-colors group-focus-within:text-red-500" />
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-14 pr-12 py-4 rounded-2xl bg-white/[0.04] border border-white/10 text-white placeholder-white/40 text-base lg:text-lg focus:outline-none focus:border-red-500/50 focus:bg-white/[0.07] focus:ring-4 focus:ring-red-500/20 backdrop-blur-xl transition-all shadow-2xl"
        />
        {inputValue && (
          <button
            onClick={handleClear}
            className="absolute right-4 p-1.5 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-all cursor-pointer"
            aria-label="Clear search"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};
