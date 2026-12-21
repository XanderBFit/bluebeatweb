'use client';

import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Calendar, ArrowRight, Phone } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/' || pathname === '';

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setHasScrolled(latest > 50);
  });

  const navItems = [
    { name: 'Home', href: '/', hash: null },
    { name: 'Mastering', href: '/knoxville-mixing-mastering', hash: null },
    { name: 'Studio', href: '/knoxville-recording-studio', hash: null },
    { name: 'Photography', href: '/photography', hash: null },
    { name: 'Music', href: '/#audio-proof', hash: '#audio-proof' },
    { name: 'About', href: '/about', hash: null },
  ];

  const handleHashClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string | null) => {
    setMobileMenuOpen(false);
    if (isHome && hash) {
      e.preventDefault();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <motion.nav
        aria-label="Primary Navigation"
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed left-0 w-full z-[100] bb-nav-wrap flex justify-center pointer-events-none"
      >
        <div
          className={`pointer-events-auto w-full flex items-center justify-between bb-nav-pill rounded-full ${
            hasScrolled
              ? 'bb-nav-pill-scrolled glass-nav shadow-2xl shadow-black/80'
              : 'bb-nav-pill-wide bg-black/40 backdrop-blur-md border border-white/10'
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            aria-label="Blue Beat Productions — Back to Homepage"
            onClick={(e) => {
              setMobileMenuOpen(false);
              if (isHome) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-3 group flex-shrink-0"
          >
            <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-500 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform flex-shrink-0">
              <div className="w-full h-full bg-[#030612] rounded-full flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-base md:text-lg tracking-wider text-white group-hover:text-cyan-300 transition-colors whitespace-nowrap">
                BLUE BEAT
              </span>
              <span className="text-[8px] font-mono tracking-widest text-cyan-400/90 -mt-1 uppercase hidden sm:block whitespace-nowrap">
                Blue Beat Productions &middot; Home
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-5">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleHashClick(e, item.hash)}
                className="text-xs font-sans font-medium text-white/70 hover:text-white transition-colors relative py-1 group whitespace-nowrap"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-cyan-400 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-3 flex-shrink-0">
            <Link
              href={isHome ? '#contact-cta' : '/contact'}
              onClick={(e) => {
                trackEvent('cta_click', { location: 'navbar', label: 'book_mixing_photo' });
                handleHashClick(e, isHome ? '#contact-cta' : null);
              }}
              className="text-xs font-sans font-bold text-black bg-cyan-400 hover:bg-cyan-300 transition-all duration-300 px-4 py-2 rounded-full flex items-center gap-1.5 shadow-md shadow-cyan-400/20 whitespace-nowrap"
            >
              <span>Book Mixing &amp; Photo</span>
              <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white/80 hover:text-white focus:outline-none"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-[#030612]/95 backdrop-blur-2xl flex flex-col justify-center px-8 pt-20 pb-12 lg:hidden"
          >
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 p-2 text-white/70 hover:text-white"
              aria-label="Close Menu"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex flex-col gap-6 text-center">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleHashClick(e, item.hash)}
                  className="font-display text-2xl font-bold text-white hover:text-cyan-400 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-6 border-t border-white/10 flex flex-col gap-4 mt-4">
                <Link
                  href={isHome ? '#contact-cta' : '/contact'}
                  onClick={(e) => {
                    trackEvent('cta_click', { location: 'navbar_mobile', label: 'book_mixing_photo' });
                    handleHashClick(e, isHome ? '#contact-cta' : null);
                  }}
                  className="w-full py-4 rounded-xl bg-cyan-400 text-black font-bold text-sm text-center flex items-center justify-center gap-2"
                >
                  <span>Book Mixing &amp; Photo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="https://calendar.app.google/SgTtTgjjYob5RnHUA"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('consultation_booking_click', { location: 'navbar_mobile' })}
                  className="w-full py-3.5 rounded-xl bg-white/10 text-white font-medium text-xs text-center flex items-center justify-center gap-2"
                >
                  <Calendar className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                  <span>Book Video Consult</span>
                </a>
                <a
                  href="tel:+18659992449"
                  onClick={() => trackEvent('contact_phone_click', { location: 'navbar_mobile' })}
                  className="w-full py-3.5 rounded-xl bg-white/10 text-white font-medium text-xs text-center flex items-center justify-center gap-2"
                >
                  <Phone className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                  <span>Call (865) 999-2449</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
