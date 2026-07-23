import { motion } from 'framer-motion';
import { Search, Heart, Info, Monitor, ShieldCheck, Zap } from 'lucide-react';

const features = [
  {
    icon: Search,
    title: 'Instant Global Search',
    description:
      'Search through over 500,000+ films instantly with smart auto-suggestions, genre filtering, and real-time TMDb proxy integration.',
  },
  {
    icon: Heart,
    title: 'Personal Watchlists',
    description:
      'Curate your personal favorite movies with local SQLite database persistence, making tracking your watch history effortless.',
  },
  {
    icon: Info,
    title: 'Deep Cinematic Metadata',
    description:
      'Explore rich cast details, release histories, age ratings, directorship credits, and crisp HD movie artwork in high fidelity.',
  },
  {
    icon: Monitor,
    title: 'Responsive & Cinematic',
    description:
      'Flawlessly adapted for desktop, tablet, and mobile devices with fluid 60fps animations and Apple TV+ level visual restraint.',
  },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="relative py-24 md:py-36 px-6 bg-[#07070a]">
      {/* Background Subtle Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-red-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-white/70 text-xs font-semibold uppercase tracking-widest mb-3">
            <Zap className="w-3.5 h-3.5 text-red-500" />
            Designed For Enthusiasts
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Crafted for Cinematic Perfection
          </h2>
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto mt-4 font-normal">
            Every feature is designed with restraint, precision, and focus on your movie discovery experience.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="glass-panel glass-panel-hover p-8 rounded-3xl flex flex-col justify-between group"
              >
                <div>
                  {/* Icon Badge */}
                  <div className="w-14 h-14 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-red-500 mb-6 group-hover:bg-red-500 group-hover:text-white group-hover:border-red-500 transition-all duration-300 shadow-lg">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Title & Copy */}
                  <h3 className="font-display text-xl font-bold text-white mb-3 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center gap-2 text-xs font-semibold text-white/40 group-hover:text-red-500 transition-colors">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Enterprise Grade</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
