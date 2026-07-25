import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { posters, type MovieData } from '../data/posters';
import { Play, Star, Search, Flame, TrendingUp, Globe } from 'lucide-react';
import { useState, useRef } from 'react';
import { staggerContainer, fadeUp } from '../utils/motion';

interface HeroProps {
  onSelectMovie: (movie: MovieData) => void;
}

const stats = [
  { value: '500K+', label: 'Catalog', icon: Globe },
  { value: '4.9', label: 'Rating', icon: Star, isRating: true },
  { value: '100%', label: 'Ad Free', icon: TrendingUp },
];

export default function Hero({ onSelectMovie }: HeroProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8], [0.35, 0.05]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const match = posters.find((p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    onSelectMovie(match ?? posters[0]);
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-[100vh] flex items-center justify-center pt-32 pb-24 md:pt-48 md:pb-36 px-6 overflow-hidden bg-[#07070a]"
    >
      {/* Ambient Glow Layers */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-red-600/12 rounded-full blur-[160px] animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-900/8 rounded-full blur-[140px]" />
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-red-900/6 rounded-full blur-[120px]" />
      </div>

      {/* Floating Poster Collage (scroll-driven) */}
      <motion.div
        style={
          prefersReducedMotion
            ? { opacity: 0.2 }
            : { y: bgY, scale: bgScale, opacity: bgOpacity }
        }
        className="absolute inset-0 z-0 overflow-hidden pointer-events-none will-change-transform"
      >
        <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-5 md:gap-8 p-6 md:p-12">
          {posters.map((movie, idx) => (
            <motion.div
              key={movie.id + idx}
              initial={{ y: 0 }}
              animate={
                prefersReducedMotion
                  ? {}
                  : { y: [0, -20, 0], rotate: (idx % 2 === 0 ? 1 : -1) * (2 + (idx % 3)) }
              }
              transition={{
                duration: 8 + (idx % 5),
                repeat: Infinity,
                ease: 'easeInOut',
                delay: idx * 0.25,
              }}
              className="w-28 sm:w-36 md:w-48 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-white/8 flex-shrink-0"
            >
              <img
                src={movie.src}
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover filter brightness-80 contrast-105 saturate-90"
              />
            </motion.div>
          ))}
        </div>
        {/* Cinematic dark vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070a]/55 via-[#07070a]/75 to-[#07070a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07070a]/40 via-transparent to-[#07070a]/40" />
      </motion.div>

      {/* Hero Content */}
      <motion.div
        style={prefersReducedMotion ? {} : { y: contentY }}
        className="relative z-10 w-full max-w-5xl mx-auto text-center flex flex-col items-center will-change-transform"
      >
        {/* Badge */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-md shadow-xl">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            <Flame className="w-3.5 h-3.5 text-red-500" />
            <span className="text-xs font-bold uppercase tracking-widest text-white/85">
              The Next Era of Movie Discovery
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.04] text-white mb-6"
        >
          Discover Your{' '}
          <br className="hidden sm:block" />
          <span className="text-gradient-red">Next Obsession</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg md:text-xl text-white/65 max-w-2xl mx-auto mb-10 leading-relaxed font-normal"
        >
          Explore curated masterpieces, trending blockbusters, and hidden cinematic gems
          with rich interactive insights and effortless watchlist tracking.
        </motion.p>

        {/* Search + CTA */}
        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-xl mb-14 flex flex-col sm:flex-row items-center gap-3"
        >
          <form onSubmit={handleSearchSubmit} className="relative w-full flex-1">
            <Search
              className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none transition-colors duration-300 ${
                isFocused ? 'text-red-500' : 'text-white/35'
              }`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Search movies, directors, genres…"
              aria-label="Search movies"
              className={`w-full pl-12 pr-4 py-4 rounded-2xl bg-white/[0.06] border text-white placeholder-white/35 text-sm focus:outline-none transition-all duration-300 backdrop-blur-md shadow-xl ${
                isFocused
                  ? 'border-red-500 ring-2 ring-red-500/25 bg-white/[0.08]'
                  : 'border-white/12 hover:border-white/20'
              }`}
            />
          </form>

          <button
            onClick={() => onSelectMovie(posters[0])}
            className="w-full sm:w-auto min-h-[52px] btn-primary px-8 py-3.5 rounded-2xl text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-red-500 shadow-2xl shadow-red-600/25 hover:shadow-red-600/40 transition-all duration-300"
          >
            <Play className="w-4 h-4 fill-white" />
            Explore Spotlight
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={prefersReducedMotion ? {} : staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-3 gap-6 md:gap-12 pt-8 border-t border-white/10 max-w-md w-full"
        >
          {stats.map(({ value, label, icon: Icon, isRating }) => (
            <motion.div
              key={label}
              variants={prefersReducedMotion ? {} : fadeUp}
              className="flex flex-col items-center gap-1"
            >
              <div className="font-display text-2xl md:text-3xl font-extrabold text-white flex items-center justify-center gap-1">
                {value}
                {isRating && <Icon className="w-4 h-4 text-yellow-400 fill-yellow-400" />}
              </div>
              <div className="text-xs uppercase tracking-wider text-white/45 font-medium">
                {label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom fade-out gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#07070a] to-transparent pointer-events-none z-10" />
    </section>
  );
}
