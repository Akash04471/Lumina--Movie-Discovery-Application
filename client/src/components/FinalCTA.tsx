import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Sparkles, Film, ArrowRight, Clapperboard } from 'lucide-react';
import { type MovieData, posters } from '../data/posters';
import { fadeUp, staggerContainer, wordReveal, viewportOnce } from '../utils/motion';

interface FinalCTAProps {
  onSelectMovie: (movie: MovieData) => void;
}

const words = ['Ready', 'to', 'Start', 'Your', 'Film', 'Journey?'];
const accentWords = new Set(['Film', 'Journey?']);

export default function FinalCTA({ onSelectMovie }: FinalCTAProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.06, 0.28, 0.08]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 1.25, 0.85]);
  const glowY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-48 bg-[#07070a] overflow-hidden flex flex-col items-center justify-center text-center z-10"
    >
      {/* Scroll-linked Background Glow */}
      <motion.div
        style={
          prefersReducedMotion
            ? { opacity: 0.08 }
            : { opacity: glowOpacity, scale: glowScale, y: glowY }
        }
        className="absolute inset-0 pointer-events-none flex items-center justify-center will-change-transform"
      >
        <div className="w-[900px] h-[500px] bg-red-600 rounded-full blur-[200px]" />
      </motion.div>

      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-4xl mx-auto w-full px-6 flex flex-col items-center justify-center text-center relative z-10">
        <motion.div
          variants={prefersReducedMotion ? {} : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col items-center justify-center text-center w-full"
        >
          {/* Badge */}
          <motion.div
            variants={prefersReducedMotion ? {} : fadeUp}
            className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-white/[0.05] border border-white/10 text-white/80 text-xs font-semibold uppercase tracking-widest mb-8 shadow-xl backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-red-500" />
            <span>Unmatched Cinematic Discovery</span>
          </motion.div>

          {/* Word-by-word Heading */}
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6 flex flex-wrap justify-center gap-x-4 gap-y-1">
            {words.map((word, idx) => (
              <motion.span
                key={idx}
                custom={idx}
                variants={prefersReducedMotion ? {} : wordReveal}
                className={accentWords.has(word) ? 'text-gradient-red' : 'text-white'}
              >
                {word}
              </motion.span>
            ))}
          </h2>

          {/* Copy */}
          <motion.p
            variants={prefersReducedMotion ? {} : fadeUp}
            className="text-white/65 text-base md:text-xl max-w-xl mx-auto mb-12 leading-relaxed font-normal"
          >
            Experience cinema like never before. Browse thousands of curated films,
            track your watchlists, and dive into high-fidelity movie insights.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={prefersReducedMotion ? {} : fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
          >
            <button
              onClick={() => onSelectMovie(posters[0])}
              className="btn-primary min-h-[52px] px-10 py-4 rounded-2xl text-white font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-2xl shadow-red-600/20 hover:shadow-red-600/35 cursor-pointer focus-visible:outline-2 focus-visible:outline-red-500 transition-all duration-300 group"
            >
              <Film className="w-4 h-4" />
              <span>Launch Explorer Now</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onSelectMovie(posters[2])}
              className="btn-secondary min-h-[52px] px-8 py-4 rounded-2xl text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-red-500 hover:border-white/30 transition-all duration-300"
            >
              <Clapperboard className="w-4 h-4" />
              <span>Browse Catalog</span>
            </button>
          </motion.div>

          <motion.p
            variants={prefersReducedMotion ? {} : fadeUp}
            className="text-xs text-white/35 mt-7 font-medium tracking-wide"
          >
            Free forever · No subscription required · Instant access
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
