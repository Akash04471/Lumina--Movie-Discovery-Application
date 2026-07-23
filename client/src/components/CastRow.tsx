import React from 'react';
import type { CastMember } from '../types/movie';

interface CastRowProps {
  cast: CastMember[];
}

const TMDB_PROFILE_BASE = 'https://image.tmdb.org/t/p/w185';
const FALLBACK_AVATAR = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop';

export const CastRow: React.FC<CastRowProps> = ({ cast }) => {
  if (!cast || cast.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold font-display text-white tracking-tight flex items-center gap-2">
        Top Cast
        <span className="text-xs font-normal text-white/40">({cast.length})</span>
      </h3>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-white/10 snap-x snap-mandatory">
        {cast.slice(0, 15).map((member) => {
          const profileUrl = member.profile_path
            ? `${TMDB_PROFILE_BASE}${member.profile_path}`
            : FALLBACK_AVATAR;

          return (
            <div
              key={member.id}
              className="flex-none w-32 sm:w-36 snap-start group rounded-2xl bg-white/[0.03] border border-white/10 p-3 hover:bg-white/[0.07] hover:border-white/20 transition-all duration-300 shadow-lg"
            >
              <div className="w-full aspect-square rounded-xl overflow-hidden mb-3 bg-surface border border-white/5 shadow-inner">
                <img
                  src={profileUrl}
                  alt={member.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h4 className="font-semibold text-xs sm:text-sm text-white line-clamp-1 group-hover:text-red-400 transition-colors">
                {member.name}
              </h4>
              <p className="text-[11px] text-white/50 line-clamp-1 mt-0.5 font-medium">
                {member.character}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
