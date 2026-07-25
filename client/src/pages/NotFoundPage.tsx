import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Film, Home, Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = '404 — Page Not Found | Lumina';
    return () => {
      document.title = 'Lumina — Movie Discovery Application';
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#07070a] text-white flex flex-col justify-between grain-overlay selection:bg-red-600 selection:text-white">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-36 pb-20 w-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl w-full text-center p-8 sm:p-14 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-2xl shadow-2xl relative overflow-hidden"
        >
          {/* Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* 404 Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/15 border border-red-500/30 text-red-400 font-bold text-xs uppercase tracking-widest mb-6">
            <Film className="w-3.5 h-3.5" />
            404 Error
          </div>

          <h1 className="text-6xl sm:text-8xl font-black font-display tracking-tight text-white mb-4">
            4<span className="text-gradient-red">0</span>4
          </h1>

          <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 font-display">
            Scene Not Found
          </h2>

          <p className="text-white/60 text-sm sm:text-base leading-relaxed mb-8">
            The page or movie reel you're looking for doesn't exist, has been moved, or was edited out of the final cut.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/browse')}
              className="w-full sm:w-auto btn-primary px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <Search className="w-4 h-4" />
              Browse Catalog
            </button>
            <button
              onClick={() => navigate('/')}
              className="w-full sm:w-auto btn-secondary px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-white flex items-center justify-center gap-2 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              Return Home
            </button>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};
