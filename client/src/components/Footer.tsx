import { Film, Heart, Globe, Code2, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { staggerContainer, fadeUp } from '../utils/motion';

const navLinks = [
  { label: 'Browse Movie Catalog', href: '/browse' },
  { label: 'Your Saved Favorites', href: '/favorites' },
  { label: 'Spotlight Homepage', href: '/' },
];

const techStack = ['React 19', 'TypeScript', 'Tailwind v4', 'Framer Motion', 'Prisma SQLite', 'TMDb Proxy'];

const socialLinks = [
  { href: 'https://github.com', icon: Code2, title: 'GitHub Repository' },
  { href: 'https://twitter.com', icon: Share2, title: 'Share Platform' },
  { href: '#', icon: Globe, title: 'Official Site' },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}
      className="bg-[#050508] border-t border-white/8 py-16 px-6 relative z-10 text-white/65"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 pb-12 border-b border-white/8">

        {/* Brand Column */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="md:col-span-5 space-y-5"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-white shadow-lg shadow-red-600/25">
              <Film className="w-4 h-4" />
            </div>
            <span className="font-display font-extrabold text-xl text-white tracking-tight">
              LUMINA
            </span>
          </motion.div>

          <motion.p variants={fadeUp} className="text-xs md:text-sm text-white/55 leading-relaxed max-w-sm font-normal">
            A premium cinematic movie discovery platform designed for film enthusiasts.
            Powered by TMDb API and built with Apple TV+ level design aesthetics.
          </motion.p>

          <motion.div variants={fadeUp} className="flex items-center gap-3 pt-1">
            {socialLinks.map(({ href, icon: Icon, title }) => (
              <a
                key={title}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                title={title}
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/55 hover:text-white hover:bg-white/12 hover:border-white/20 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-red-500"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="md:col-span-3 space-y-4"
        >
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">
            Platform Navigation
          </h4>
          <ul className="space-y-2.5 text-xs font-medium text-white/55">
            {navLinks.map(({ label, href }) => (
              <li key={label}>
                <Link
                  to={href}
                  className="hover:text-red-500 transition-colors duration-200 hover:pl-1 transition-all"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:col-span-4 space-y-4"
        >
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">Engineering</h4>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-medium text-white/65 hover:text-white/85 hover:border-white/20 transition-colors duration-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/35 gap-4">
        <p>© {new Date().getFullYear()} Lumina Discovery Inc. All movie metadata sourced from TMDb.</p>
        <p className="flex items-center gap-1.5">
          Crafted with{' '}
          <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />{' '}
          for Movie Enthusiasts
        </p>
      </div>
    </motion.footer>
  );
}
