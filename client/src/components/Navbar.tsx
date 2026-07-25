import { useEffect, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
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
    setScrolled(latest > 20);
  });

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navLinks = [
    { label: 'Browse Catalog', href: '/browse' },
    { label: 'Favorites', href: '/favorites', count: favorites.length },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3.5 bg-[#07070a]/92 backdrop-blur-2xl border-b border-white/10 shadow-2xl shadow-black/80'
          : 'py-6 bg-gradient-to-b from-[#07070a]/90 via-[#07070a]/40 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">

        {/* ─── Logo ─── */}
        <Link to="/" className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-red-500 rounded-xl">
          <motion.div
            whileHover={{ scale: 1.08, rotate: 3 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 via-red-600 to-red-800 flex items-center justify-center shadow-lg shadow-red-600/40 group-hover:shadow-red-600/60 border border-red-400/30"
          >
            <Film className="w-5 h-5 text-white" />
          </motion.div>
          <div className="flex flex-col">
            <span className="font-display font-black text-xl tracking-tight text-white flex items-center gap-2">
              <span className="bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent group-hover:from-white group-hover:to-red-400 transition-all">
                LUMINA
              </span>
              {/* Pulsing dot with glow */}
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500 shadow-sm shadow-red-500" />
              </span>
            </span>
          </div>
        </Link>

        {/* ─── Desktop Nav Links ─── */}
        <nav className="hidden md:flex items-center gap-1.5 bg-white/[0.04] border border-white/10 p-1.5 rounded-full backdrop-blur-xl shadow-inner shadow-white/5">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.label}
                to={link.href}
                className={`relative px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-red-500 ${
                  isActive
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/40'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label === 'Favorites' && (
                  <Heart className={`w-3.5 h-3.5 transition-all duration-300 ${isActive ? 'fill-white stroke-white' : 'stroke-current'}`} />
                )}
                <span>{link.label}</span>
                {link.count !== undefined && link.count > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={`ml-0.5 min-w-[20px] h-[20px] px-1.5 rounded-full text-[10px] font-extrabold flex items-center justify-center transition-colors ${
                      isActive ? 'bg-white text-red-600' : 'bg-red-600 text-white shadow-sm shadow-red-600/50'
                    }`}
                  >
                    {link.count}
                  </motion.span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* ─── Desktop Actions ─── */}
        <div className="hidden md:flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.12)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onSearchClick}
            className="min-w-[44px] min-h-[44px] p-2.5 rounded-full bg-white/[0.05] border border-white/10 text-white/70 hover:text-white transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-red-500 flex items-center justify-center backdrop-blur-md shadow-lg"
            title="Search Movies"
            aria-label="Search movies"
          >
            <Search className="w-4 h-4" />
          </motion.button>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/browse"
              className="btn-primary min-h-[44px] px-6 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider text-white flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-red-500 shadow-xl shadow-red-600/30"
            >
              <Sparkles className="w-3.5 h-3.5 fill-white" />
              Explore App
            </Link>
          </motion.div>
        </div>

        {/* ─── Mobile Hamburger ─── */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden min-w-[44px] min-h-[44px] p-2.5 rounded-xl bg-white/[0.06] border border-white/12 text-white flex items-center justify-center focus-visible:outline-2 focus-visible:outline-red-500 transition-colors hover:bg-white/12 backdrop-blur-md"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mobileOpen ? 'x' : 'menu'}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.div>
          </AnimatePresence>
        </button>
      </div>

      {/* ─── Mobile Drawer ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden fixed inset-x-0 top-[68px] bg-[#07070a]/98 backdrop-blur-2xl border-b border-white/10 p-6 flex flex-col gap-3 shadow-2xl shadow-black/80 z-50"
          >
            {[{ label: 'Home', href: '/' }, ...navLinks].map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3.5 px-4 rounded-xl text-base font-bold flex items-center justify-between transition-all ${
                    isActive
                      ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                      : 'text-white/80 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {link.label === 'Favorites' && (
                      <Heart className={`w-4 h-4 ${isActive ? 'fill-white stroke-white' : 'text-red-500 fill-red-500'}`} />
                    )}
                    {link.label}
                  </span>
                  {(link as any).count !== undefined && (link as any).count > 0 && (
                    <span className={`text-xs px-2.5 py-1 rounded-full font-extrabold ${isActive ? 'bg-white text-red-600' : 'bg-red-600 text-white'}`}>
                      {(link as any).count}
                    </span>
                  )}
                </Link>
              );
            })}

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <button
                onClick={() => { setMobileOpen(false); onSearchClick?.(); }}
                className="w-full py-3.5 px-4 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
              >
                <Search className="w-4 h-4 text-red-500" />
                Quick Search
              </button>
              <Link
                to="/browse"
                onClick={() => setMobileOpen(false)}
                className="w-full btn-primary py-3.5 rounded-xl text-white text-center text-sm font-extrabold uppercase tracking-wider shadow-lg shadow-red-600/30"
              >
                Explore Catalog
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
