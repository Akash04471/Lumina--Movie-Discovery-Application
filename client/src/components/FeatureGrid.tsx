import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Search, Heart, Info, Monitor, ShieldCheck, Zap, ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motion';

const features = [
  {
    icon: Search,
    title: 'Instant Global Search',
    subtitle: 'Lightning Fast Proxy',
    description:
      'Search through 500,000+ films instantly with smart auto-suggestions, genre filtering, and real-time TMDb proxy integration.',
    gradient: 'from-red-600/20 via-red-500/10 to-transparent',
    borderGlow: 'group-hover:border-red-500/50',
    iconBg: 'group-hover:bg-red-600 group-hover:text-white',
    glowColor: 'group-hover:shadow-red-600/25',
  },
  {
    icon: Heart,
    title: 'Personal Watchlists',
    subtitle: 'SQLite Persistent State',
    description:
      'Curate your personal favorite movies with local database persistence, making tracking your watch history effortless.',
    gradient: 'from-rose-600/20 via-red-500/10 to-transparent',
    borderGlow: 'group-hover:border-rose-500/50',
    iconBg: 'group-hover:bg-rose-600 group-hover:text-white',
    glowColor: 'group-hover:shadow-rose-600/25',
  },
  {
    icon: Info,
    title: 'Deep Cinematic Metadata',
    subtitle: 'Rich TMDb Insights',
    description:
      'Explore rich cast details, release histories, age ratings, directorship credits, and crisp HD movie artwork.',
    gradient: 'from-amber-600/20 via-orange-500/10 to-transparent',
    borderGlow: 'group-hover:border-amber-500/50',
    iconBg: 'group-hover:bg-amber-600 group-hover:text-white',
    glowColor: 'group-hover:shadow-amber-600/25',
  },
  {
    icon: Monitor,
    title: 'Responsive & Cinematic',
    subtitle: 'Fluid 60fps Layouts',
    description:
      'Flawlessly adapted for desktop, tablet, and mobile with fluid 60fps animations and Apple TV+ level visual restraint.',
    gradient: 'from-purple-600/20 via-red-500/10 to-transparent',
    borderGlow: 'group-hover:border-purple-500/50',
    iconBg: 'group-hover:bg-purple-600 group-hover:text-white',
    glowColor: 'group-hover:shadow-purple-600/25',
  },
];

export default function FeatureGrid() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 1.3, 0.8]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.06, 0.20, 0.06]);

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative py-28 md:py-44 bg-[#07070a] border-b border-white/5 overflow-hidden z-10 flex flex-col items-center justify-center text-center"
    >
      {/* Scroll-linked Ambient Glow */}
      <motion.div
        style={
          prefersReducedMotion
            ? { opacity: 0.08 }
            : { scale: glowScale, opacity: glowOpacity }
        }
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[650px] bg-red-600 rounded-full blur-[200px] pointer-events-none will-change-transform"
      />

      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 flex flex-col items-center justify-center text-center relative z-10">
        {/* Section Header (Explicit flex-col items-center justify-center text-center) */}
        <motion.div
          variants={prefersReducedMotion ? {} : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col items-center justify-center text-center mb-16 md:mb-24 w-full max-w-3xl mx-auto"
        >
          <motion.div
            variants={prefersReducedMotion ? {} : fadeUp}
            className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/80 text-xs font-semibold uppercase tracking-widest mb-5 shadow-lg"
          >
            <Zap className="w-3.5 h-3.5 text-red-500 fill-red-500/20" />
            <span>Designed For Enthusiasts</span>
          </motion.div>

          <motion.h2
            variants={prefersReducedMotion ? {} : fadeUp}
            className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-5 text-center w-full"
          >
            Crafted for{' '}
            <span className="text-gradient-red">Cinematic Perfection</span>
          </motion.h2>

          <motion.p
            variants={prefersReducedMotion ? {} : fadeUp}
            className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal text-center"
          >
            Every feature is engineered with restraint, precision, and focus on your
            movie discovery experience.
          </motion.p>
        </motion.div>

        {/* Feature Cards Grid (Centered flex container & card items alignment) */}
        <motion.div
          variants={prefersReducedMotion ? {} : staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 w-full justify-items-center"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={prefersReducedMotion ? {} : fadeUp}
                whileHover={prefersReducedMotion ? {} : { y: -10, scale: 1.02 }}
                className={`group relative glass-panel p-8 rounded-3xl flex flex-col justify-between items-center text-center overflow-hidden border border-white/10 ${feature.borderGlow} transition-all duration-500 shadow-xl ${feature.glowColor} hover:shadow-2xl cursor-pointer will-change-transform w-full max-w-sm`}
              >
                {/* Hover Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-b ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                <div className="relative z-10 flex flex-col items-center justify-center text-center w-full gap-5">
                  {/* Subtitle Badge */}
                  <span className="text-[10px] font-bold uppercase tracking-widest text-red-400/80 bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20 inline-block">
                    {feature.subtitle}
                  </span>

                  {/* Icon */}
                  <div
                    className={`w-16 h-16 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-red-500 ${feature.iconBg} transition-all duration-400 shadow-lg group-hover:scale-110 group-hover:shadow-xl mx-auto`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-xl font-bold text-white tracking-tight group-hover:text-red-400 transition-colors duration-300 text-center">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/55 text-sm leading-relaxed font-normal text-center">
                    {feature.description}
                  </p>
                </div>

                {/* Footer */}
                <div className="relative z-10 pt-6 mt-4 w-full border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white/40 group-hover:text-white/80 transition-colors duration-300">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-red-500" />
                    <span className="text-[11px] uppercase tracking-wider">Enterprise Grade</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 group-hover:text-red-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
