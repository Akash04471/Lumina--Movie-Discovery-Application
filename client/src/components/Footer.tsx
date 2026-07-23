import { Film, Heart, Globe, Code2, Share2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050508] border-t border-white/10 py-16 px-6 relative z-10 text-white/70">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white shadow-md">
              <Film className="w-4 h-4" />
            </div>
            <span className="font-display font-extrabold text-xl text-white tracking-tight">
              LUMINA
            </span>
          </div>
          <p className="text-xs md:text-sm text-white/60 leading-relaxed max-w-sm font-normal">
            A premium cinematic movie discovery platform designed for film enthusiasts. Powered by TMDb API and built with Apple TV+ level design aesthetics.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
              title="GitHub Repository"
            >
              <Code2 className="w-4 h-4" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
              title="Share Platform"
            >
              <Share2 className="w-4 h-4" />
            </a>
            <a 
              href="#" 
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
              title="Official Site"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">Platform</h4>
          <ul className="space-y-2 text-xs font-medium text-white/60">
            <li><a href="#discover" className="hover:text-red-500 transition-colors">Trending Movies</a></li>
            <li><a href="#showcase" className="hover:text-red-500 transition-colors">Spotlight Showcase</a></li>
            <li><a href="#features" className="hover:text-red-500 transition-colors">Feature Highlights</a></li>
            <li><a href="#hero" className="hover:text-red-500 transition-colors font-semibold text-white">Explore Catalog</a></li>
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="md:col-span-4 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">Engineering</h4>
          <div className="flex flex-wrap gap-2 pt-1">
            {['React 19', 'TypeScript', 'Tailwind v4', 'Framer Motion', 'Prisma SQLite', 'TMDb Proxy'].map((tech) => (
              <span key={tech} className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-medium text-white/70">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-4">
        <p>© {new Date().getFullYear()} Lumina Discovery Inc. All movie metadata sourced from TMDb.</p>
        <p className="flex items-center gap-1">
          Crafted with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for Movie Enthusiasts
        </p>
      </div>
    </footer>
  );
}
