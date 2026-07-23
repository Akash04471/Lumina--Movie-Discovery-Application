import React from 'react';
import { Film, SearchX } from 'lucide-react';

interface EmptyStateProps {
  query?: string;
  onClearSearch?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ query, onClearSearch }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 md:p-16 my-12 rounded-3xl bg-white/[0.02] border border-white/10 max-w-xl mx-auto text-center backdrop-blur-xl shadow-2xl">
      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 mb-6">
        {query ? <SearchX className="w-8 h-8" /> : <Film className="w-8 h-8" />}
      </div>
      <h3 className="text-xl font-bold text-white mb-2 font-display">
        {query ? `No movies found for "${query}"` : 'No movies available'}
      </h3>
      <p className="text-white/60 text-sm mb-6 leading-relaxed">
        {query
          ? 'Check your spelling or try searching for another title, actor, or genre.'
          : 'We could not find any movies right now. Please check back later.'}
      </p>
      {query && onClearSearch && (
        <button
          onClick={onClearSearch}
          className="btn-secondary px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
        >
          Clear Search Filter
        </button>
      )}
    </div>
  );
};
