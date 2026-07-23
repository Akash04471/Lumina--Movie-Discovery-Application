import { motion } from 'framer-motion';
import { Sparkles, Film, ArrowRight } from 'lucide-react';
import { type MovieData, posters } from '../data/posters';

interface FinalCTAProps {
  onSelectMovie: (movie: MovieData) => void;
}

export default function FinalCTA({ onSelectMovie }: FinalCTAProps) {
  return (
    <section className="relative py-28 md:py-40 px-6 bg-[#07070a] overflow-hidden">
      {/* Background Ambient Mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-red-600/10 rounded-full blur-[160px]" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/80 text-xs font-semibold uppercase tracking-widest mb-6">
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            Unmatched Cinematic Discovery
          </div>

          {/* Title */}
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Ready to Start <br />
            <span className="text-gradient-red">Your Film Journey?</span>
          </h2>

          {/* Copy */}
          <p className="text-white/70 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed font-normal">
            Experience cinema like never before. Browse thousands of curated films, track your watchlists, and dive into high-fidelity movie insights.
          </p>

          {/* Action Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onSelectMovie(posters[0])}
              className="btn-primary px-10 py-4 rounded-2xl text-white font-extrabold text-sm uppercase tracking-wider flex items-center gap-2 shadow-2xl cursor-pointer"
            >
              <Film className="w-4 h-4 fill-white" />
              Launch Explorer Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-white/40 mt-6 font-medium">
            Free forever · No subscription required · Instant access
          </p>
        </motion.div>
      </div>
    </section>
  );
}
