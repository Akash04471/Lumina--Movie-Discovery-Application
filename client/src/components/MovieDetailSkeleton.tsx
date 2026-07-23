import React from 'react';

export const MovieDetailSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#07070a] text-white animate-pulse">
      {/* Backdrop Skeleton */}
      <div className="h-[45vh] sm:h-[60vh] w-full bg-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
      </div>

      {/* Main Content Layout Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 -mt-32 relative z-10 space-y-12 pb-20">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Poster Skeleton */}
          <div className="w-56 sm:w-72 aspect-[2/3] rounded-3xl bg-white/10 border border-white/10 shrink-0 shadow-2xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
          </div>

          {/* Info Details Skeleton */}
          <div className="flex-1 space-y-6 pt-4 w-full">
            <div className="h-10 bg-white/10 rounded-xl w-3/4" />
            <div className="h-4 bg-white/5 rounded-lg w-1/3" />
            
            <div className="flex gap-2">
              <div className="h-8 bg-white/10 rounded-full w-20" />
              <div className="h-8 bg-white/10 rounded-full w-24" />
              <div className="h-8 bg-white/10 rounded-full w-16" />
            </div>

            <div className="flex items-center gap-6 py-2">
              <div className="h-12 bg-white/10 rounded-2xl w-32" />
              <div className="h-12 bg-white/10 rounded-2xl w-40" />
            </div>

            <div className="space-y-3 pt-2">
              <div className="h-4 bg-white/10 rounded-md w-full" />
              <div className="h-4 bg-white/10 rounded-md w-5/6" />
              <div className="h-4 bg-white/10 rounded-md w-2/3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
