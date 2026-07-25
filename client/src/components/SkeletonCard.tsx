import React from 'react';

interface SkeletonCardProps {
  count?: number;
}

export const SkeletonCard: React.FC = () => {
  return (
    <div className="relative rounded-2xl bg-white/[0.03] border border-white/5 overflow-hidden flex flex-col h-full w-full animate-pulse shadow-lg">
      {/* Poster Skeleton */}
      <div className="aspect-[2/3] w-full bg-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
      </div>
      {/* Meta Content Skeleton */}
      <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
        <div className="space-y-2">
          <div className="h-5 bg-white/10 rounded-md w-3/4" />
          <div className="h-4 bg-white/5 rounded-md w-1/2" />
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <div className="h-4 bg-white/10 rounded-full w-12" />
          <div className="h-4 bg-white/5 rounded-full w-8" />
        </div>
      </div>
    </div>
  );
};

export const SkeletonGrid: React.FC<SkeletonCardProps> = ({ count = 10 }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:gap-8 w-full max-w-7xl mx-auto justify-center items-stretch">
      {Array.from({ length: count }).map((_, idx) => (
        <SkeletonCard key={idx} />
      ))}
    </div>
  );
};
