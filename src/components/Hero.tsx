'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import StudioCanvas from './StudioCanvas';
import { studioSound } from '@/utils/studioSound';
import { HERO_PHOTOS } from '@/data/photography';
import { trackEvent } from '@/lib/analytics';

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (HERO_PHOTOS.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_PHOTOS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [activeSlide]);

  const currentHeroPhoto = HERO_PHOTOS[activeSlide] ?? HERO_PHOTOS[0];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    studioSound.playHarmonicChord();
    trackEvent('cta_click', { location: 'hero', target: targetId });
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bb-hero" aria-label="Alexander Blue — Blue Beat Productions Portfolio Hero">
      {/* Rotating Full-Bleed Live Stage Photography Backdrop */}
      <div className="bb-hero-photo-layer" aria-hidden="true">
        {HERO_PHOTOS.map((photo, idx) => (
          <img
            key={photo.id}
            src={photo.fullSrc}
            alt=""
            width={photo.width}
            height={photo.height}
            loading="eager"
            decoding="async"
            fetchPriority={idx === 0 ? 'high' : 'low'}
            className={`bb-hero-photo-slide ${idx === activeSlide ? 'bb-hero-photo-active' : ''}`}
          />
        ))}
        <div className="bb-hero-photo-scrim" />
      </div>

      {/* 3D Hardware-Accelerated WebGL Harmonic Ribbon Canvas */}
      <StudioCanvas />

      {/* Atmospheric Studio Vignette & Subtle Film Grain */}
      <div className="bb-hero-bg" aria-hidden="true">
        <div className="bb-hero-vignette" />
        <div className="bb-hero-grain" />
      </div>

      {/* Main Content */}
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="bb-hero-inner"
      >
        {/* Borderless Prestige Eyebrow */}
        <div className="bb-hero-eyebrow">
          <span className="bb-hero-eyebrow-dot" aria-hidden="true" />
          <span>Voted Best DJ in Knoxville &middot; Best Podcast 2026</span>
        </div>

        {/* Custom Sculptural Brand Wordmark */}
        <h1 className="bb-hero-lockup">
          <span className="bb-hero-word-blue">BLUE</span>
          <span className="bb-hero-word-beat">BEAT</span>
          <span className="sr-only"> Productions — Alexander Blue Portfolio</span>
        </h1>

        {/* Architectural Studio Sub-Seal */}
        <div className="bb-hero-subseal">
          <span className="bb-hero-rule-left" aria-hidden="true" />
          <span className="bb-hero-subseal-text">ALEXANDER BLUE &middot; PRODUCTIONS</span>
          <span className="bb-hero-rule-right" aria-hidden="true" />
        </div>

        {/* Editorial Polymath Hook */}
        <p className="bb-hero-editorial">
          Music producer. Concert photographer. Creative technologist.
        </p>

        {/* Crisp Single-Sentence Positioning */}
        <p className="bb-hero-copy">
          25+ years at the keys, studio mixing &amp; $75 mastering, one-stop ASCAP sync scoring, and touring concert photography—crafted in Knoxville for artists and brands worldwide.
        </p>

        {/* Interactive Live Stage Backdrop Indicator */}
        {currentHeroPhoto && (
          <div className="bb-hero-stage-bar" role="group" aria-label="Switch hero concert photograph">
            <span className="bb-hero-stage-credit">
              {currentHeroPhoto.shoot} &middot; {currentHeroPhoto.location}
            </span>
            <div className="bb-hero-stage-dots">
              {HERO_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Show hero stage photo ${idx + 1}: ${photo.shoot}`}
                  aria-pressed={idx === activeSlide}
                  className={`bb-hero-stage-dot ${idx === activeSlide ? 'bb-hero-stage-dot-active' : ''}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* High-Converting Dual CTA */}
        <div className="bb-hero-cta-wrap">
          <div className="bb-hero-actions">
            <a
              href="#audio-proof"
              onClick={(e) => scrollToSection(e, 'audio-proof')}
              className="bb-hero-cta"
            >
              <span>Listen to the Music</span>
              <ArrowRight className="bb-hero-cta-icon" aria-hidden="true" />
            </a>
            <a
              href="#contact-cta"
              onClick={(e) => scrollToSection(e, 'contact-cta')}
              className="bb-hero-cta-secondary"
            >
              <span>Book $75 Mastering &amp; Studio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.div>

      {/* Subtle Bottom Hairline Cue */}
      <div className="bb-hero-scroll" aria-hidden="true">
        <span className="bb-hero-scroll-label">Scroll to Audio &amp; Portfolio</span>
        <span className="bb-hero-scroll-line" />
      </div>
    </section>
  );
}
