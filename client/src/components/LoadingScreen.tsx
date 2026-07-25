import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film } from 'lucide-react';

interface LoadingScreenProps {
  onFinished?: () => void;
  minimumShowMs?: number;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onFinished,
  minimumShowMs = 2500,
}) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress counter animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, minimumShowMs / 50);

    const timer = setTimeout(() => {
      setVisible(false);
      if (onFinished) onFinished();
    }, minimumShowMs);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, [minimumShowMs, onFinished]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07070a] overflow-hidden select-none"
        >
          {/* Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover scale-105 filter brightness-75 contrast-125"
          >
            <source src="/loading-bg.mp4" type="video/mp4" />
          </video>

          {/* Cinematic Dark Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/60 to-[#07070a]/80" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#07070a]/40 to-[#07070a]" />

          {/* Content Overlay */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center text-center px-6 max-w-md w-full"
          >
            {/* Glowing Logo Icon */}
            <div className="relative mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shadow-2xl shadow-red-600/50 border border-red-500/30">
                <Film className="w-8 h-8 text-white animate-pulse" />
              </div>
              <div className="absolute inset-0 rounded-2xl bg-red-600 blur-xl opacity-40 animate-ping" />
            </div>

            {/* Brand Title */}
            <h1 className="text-3xl font-black tracking-tight text-white font-display flex items-center gap-2 mb-2">
              LUMINA
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            </h1>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-8">
              Cinematic Movie Discovery
            </p>

            {/* Loading Progress Bar */}
            <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden backdrop-blur-md border border-white/10 p-0.5 shadow-inner">
              <motion.div
                className="bg-gradient-to-r from-red-600 via-red-500 to-amber-400 h-full rounded-full shadow-lg shadow-red-500/50"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>

            <span className="text-[11px] font-bold text-white/40 tracking-wider uppercase mt-3">
              Initializing Experience • {progress}%
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
