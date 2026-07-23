import { useEffect, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Film, Menu, X, Search, Sparkles, Heart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

interface NavbarProps {
  onSearchClick?: () => void;
}

export default function Navbar({ onSearchClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const { favorites } = useFavorites();
  const location = useLocation();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 40);
  });

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-[#07070a]/85 backdrop-blur-xl border-b border-white/10 shadow-2xl'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center shadow-lg shadow-red-600/30 group-hover:scale-105 transition-transform duration-300">
            <Film className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-xl tracking-tight text-white flex items-center gap-1.5">
              LUMINA
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
            </span>
          </div>
        </Link>

        {/* Navigation links - Desktop */}
        <nav className="hidden md:flex items-center gap-1.5 bg-white/[0.03] border border-white/10 p-1.5 rounded-full backdrop-blur-md">
          {[
            { label: 'Browse Catalog', href: '/browse' },
            { label: 'Favorites', href: '/favorites', count: favorites.length },
          ].map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.label}
                to={link.href}
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label === 'Favorites' && <Heart className="w-3.5 h-3.5 fill-current" />}
                <span>{link.label}</span>
                {link.count !== undefined && link.count > 0 && (
                  <span className="ml-1 text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full text-white font-bold">
                    {link.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onSearchClick}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            title="Search Movies"
          >
            <Search className="w-4 h-4" />
          </button>

          <Link
            to="/browse"
            className="btn-primary px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 fill-white" />
            Explore App
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-white"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden fixed inset-x-0 top-[70px] bg-[#07070a]/95 backdrop-blur-2xl border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl"
        >
          {[
            { label: 'Home', href: '/' },
            { label: 'Browse Catalog', href: '/browse' },
            { label: 'Favorites', href: '/favorites', count: favorites.length },
          ].map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 px-4 rounded-xl text-lg font-semibold text-white/80 hover:text-white hover:bg-white/5 transition-all flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                {link.label === 'Favorites' && <Heart className="w-4 h-4 text-red-500 fill-red-500" />}
                {link.label}
              </span>
              {link.count !== undefined && link.count > 0 && (
                <span className="text-xs bg-red-600 px-2.5 py-1 rounded-full text-white font-bold">
                  {link.count}
                </span>
              )}
            </Link>
          ))}

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileOpen(false);
                onSearchClick?.();
              }}
              className="w-full py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-semibold flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4 text-red-500" />
              Quick Search
            </button>
            <Link
              to="/browse"
              onClick={() => setMobileOpen(false)}
              className="w-full btn-primary py-3.5 rounded-xl text-white text-center text-sm font-bold uppercase tracking-wider"
            >
              Explore Catalog
            </Link>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
