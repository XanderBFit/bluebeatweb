'use client';

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Menu, X, Sparkles, Calendar } from 'lucide-react';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setHasScrolled(latest > 50);
  });

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Music & Sync', href: '#music' },
    { name: 'Capabilities', href: '#capabilities' },
    { name: 'Visual Media', href: '#portfolio' },
    { name: 'Inquiry', href: '#inquiry' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-5 left-0 w-full z-[100] px-[var(--gutter)] flex justify-center pointer-events-none"
      >
        <motion.div 
          animate={{
            width: hasScrolled ? '740px' : '100%',
            maxWidth: hasScrolled ? '740px' : '1440px',
          }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto flex items-center justify-between px-6 md:px-8 py-3.5 transition-all duration-500 rounded-full ${
            hasScrolled ? 'glass-nav shadow-2xl shadow-black/80' : 'bg-black/30 backdrop-blur-md border border-white/10'
          }`}
        >
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-500 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#050505] rounded-full flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-base md:text-lg tracking-wider text-white group-hover:text-cyan-300 transition-colors">
                BLUE BEAT
              </span>
              <span className="text-[8px] font-mono tracking-widest text-white/40 -mt-1 uppercase hidden sm:block">
                Productions • Knoxville
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-xs font-sans font-medium text-white/70 hover:text-white transition-colors relative py-1 group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Desktop Action */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="https://calendly.com/alexanderblue/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-sans font-semibold text-white bg-white/10 hover:bg-white hover:text-black border border-white/20 transition-all duration-300 px-4 py-2 rounded-full flex items-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5 text-cyan-400 group-hover:text-black" />
              <span>Book Consult</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white/80 hover:text-white focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-4 top-24 z-[99] glass-panel p-6 bg-[#070b14]/95 border border-white/10 rounded-3xl shadow-2xl flex flex-col gap-4 lg:hidden backdrop-blur-2xl"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-sans font-semibold text-white/80 hover:text-cyan-400 transition-colors py-2 border-b border-white/5 flex items-center justify-between"
              >
                <span>{item.name}</span>
                <span className="text-white/20 text-xs">→</span>
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <a
                href="https://calendly.com/alexanderblue/30min"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary w-full text-center text-xs py-3.5"
              >
                Book 30-Min Studio Call
              </a>
              <a
                href="mailto:blue@bluebeatproductions.com"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-secondary w-full text-center text-xs py-3"
              >
                blue@bluebeatproductions.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
