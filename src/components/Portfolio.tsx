'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Maximize2, Play } from 'lucide-react';
import { HOME_PHOTOS, PHOTO_ITEMS, type PhotoCategory, type PhotoItem } from '@/data/photography';
import { MUSIC_VIDEOS, type VideoItem } from '@/data/videoCatalog';
import { trackEvent } from '@/lib/analytics';
import PhotoLightbox from './PhotoLightbox';

type HomeFilter = 'all' | PhotoCategory;

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<HomeFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isAutoPaused, setIsAutoPaused] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VideoItem>(MUSIC_VIDEOS[0]);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollRemainderRef = useRef(0);

  const handleSelectVideo = (video: VideoItem) => {
    setActiveVideo(video);
    setIsVideoLoaded(true);
    trackEvent('video_play', { video_id: video.youtubeId, video_title: video.title });
  };

  const visiblePhotos = HOME_PHOTOS.filter((item) =>
    activeFilter === 'all' ? true : item.category === activeFilter
  );

  const concertCount = HOME_PHOTOS.filter((p) => p.category === 'concerts').length;
  const portraitCount = HOME_PHOTOS.filter((p) => p.category === 'portraits').length;

  const syncCarouselIndex = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('[data-carousel-card="true"]');
    if (!cards.length) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Number.POSITIVE_INFINITY;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    setCarouselIndex(closestIdx);
  }, []);

  const scrollToCard = useCallback(
    (nextIdx: number) => {
      const el = carouselRef.current;
      if (!el || visiblePhotos.length === 0) return;
      const bounded = (nextIdx + visiblePhotos.length) % visiblePhotos.length;
      const cards = el.querySelectorAll<HTMLElement>('[data-carousel-card="true"]');
      const target = cards[bounded];
      if (target) {
        const left = target.offsetLeft - (el.clientWidth - target.offsetWidth) / 2;
        el.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }
      setCarouselIndex(bounded);
    },
    [visiblePhotos.length]
  );

  const handleFilterChange = (nextFilter: HomeFilter) => {
    setActiveFilter(nextFilter);
    setLightboxIndex(null);
    setCarouselIndex(0);
    scrollRemainderRef.current = 0;
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const isAutoScrolling = !isAutoPaused && lightboxIndex === null;

  useEffect(() => {
    if (!isAutoScrolling) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const el = carouselRef.current;
    if (!el) return;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTs);
      lastTs = now;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 4) {
        // Smooth ~38px/sec automatic reel progression
        scrollRemainderRef.current += (dt / 1000) * 38;
        const step = Math.floor(scrollRemainderRef.current);
        if (step >= 1) {
          scrollRemainderRef.current -= step;
          if (el.scrollLeft + step >= maxScroll - 1) {
            el.scrollLeft = 0;
          } else {
            el.scrollLeft += step;
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isAutoScrolling, activeFilter]);

  const handleCarouselPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = carouselRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('[data-carousel-card="true"]');
    const radius = 380;

    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const prox = Math.max(0, Math.min(1, 1 - dist / radius));

      const relX = ((e.clientX - rect.left) / rect.width) * 100;
      const relY = ((e.clientY - rect.top) / rect.height) * 100;

      // Subtle 3D magnetic tilt toward pointer when near or inside card
      const normX = Math.max(-1, Math.min(1, dx / (rect.width * 0.65)));
      const normY = Math.max(-1, Math.min(1, dy / (rect.height * 0.65)));
      const rx = (-normY * 6.5 * prox).toFixed(2);
      const ry = (normX * 7.5 * prox).toFixed(2);
      const lift = (-6 * prox).toFixed(2);

      card.style.setProperty('--mx', `${relX.toFixed(1)}%`);
      card.style.setProperty('--my', `${relY.toFixed(1)}%`);
      card.style.setProperty('--rx', `${rx}deg`);
      card.style.setProperty('--ry', `${ry}deg`);
      card.style.setProperty('--lift', `${lift}px`);
      card.style.setProperty('--prox', prox.toFixed(3));
    });
  }, []);

  const resetCarouselProximity = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('[data-carousel-card="true"]');
    cards.forEach((card) => {
      card.style.setProperty('--prox', '0');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--lift', '0px');
    });
  }, []);

  const activePhotoForHud = visiblePhotos[carouselIndex] ?? visiblePhotos[0];
  const progressPct =
    visiblePhotos.length > 0 ? ((carouselIndex + 1) / visiblePhotos.length) * 100 : 100;

  const handleBookShoot = (photo: PhotoItem) => {
    setLightboxIndex(null);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('bluebeat:select-service', {
          detail: {
            serviceName: 'Concert & Artist Photography',
            note: `Inquiring about photography/visual direction inspired by "${photo.title}".\nEvent date / location / deliverables: `,
          },
        })
      );
      const target = document.getElementById('contact-cta') || document.getElementById('inquiry');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className="bb-photo-section bb-photo-section-compact">
      <div id="visual-portfolio" className="absolute -top-10" />
      <div className="w-full max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-[1.5px] bg-cyan-400" aria-hidden="true" />
              <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                Live Concert &amp; Artist Photography &middot; Auto-Scrolling Reel
              </span>
            </div>
            <h2
              id="portfolio-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white"
            >
              Raw Voltage.
            </h2>
          </div>

          <div className="bb-filter-row" role="group" aria-label="Filter portfolio photography">
            {(
              [
                { id: 'all', label: `All (${HOME_PHOTOS.length})` },
                { id: 'concerts', label: `Concerts (${concertCount})` },
                { id: 'portraits', label: `Portraits (${portraitCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={activeFilter === tab.id}
                onClick={() => handleFilterChange(tab.id)}
                className={`bb-filter-pill ${activeFilter === tab.id ? 'bb-filter-pill-active' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Universal Horizontal Carousel (Desktop + Mobile) */}
        <div
          className="bb-carousel-wrap"
          onMouseEnter={() => setIsAutoPaused(true)}
          onMouseLeave={() => {
            setIsAutoPaused(false);
            resetCarouselProximity();
          }}
          onFocus={() => setIsAutoPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsAutoPaused(false);
            }
          }}
          onPointerDown={() => setIsAutoPaused(true)}
        >
          <div
            ref={carouselRef}
            onScroll={syncCarouselIndex}
            onPointerMove={handleCarouselPointerMove}
            onPointerLeave={resetCarouselProximity}
            className={`bb-photo-carousel ${isAutoScrolling ? 'bb-photo-carousel-auto' : ''}`}
            aria-label="Raw Voltage auto-scrolling photography carousel"
          >
            {visiblePhotos.map((photo, idx) => (
              <article
                key={photo.id}
                data-carousel-card="true"
                onClick={() => setLightboxIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIndex(idx);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open ${photo.title} in full-screen lightbox`}
                className="bb-photo-slide-card"
              >
                <img
                  src={photo.thumbSrc}
                  alt={photo.caption}
                  width={photo.width}
                  height={photo.height}
                  loading={idx < 4 ? 'eager' : 'lazy'}
                  className="bb-photo-img"
                />
                <div className="bb-photo-spotlight" aria-hidden="true" />
                <div className="bb-photo-overlay">
                  <div className="bb-photo-meta">
                    <span className="bb-photo-badge">{photo.shoot}</span>
                    <span className="p-2 rounded-full bg-white/10 backdrop-blur-md text-white">
                      <Maximize2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="bb-photo-title">{photo.title}</h3>
                  <p className="bb-photo-sub">
                    {photo.location} &bull; {photo.year}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="bb-carousel-hud bb-carousel-hud-always" role="region" aria-label="Carousel navigation controls">
            <div className="bb-carousel-meta">
              <div className="bb-carousel-counter">
                <span className="bb-carousel-num">
                  {String(carouselIndex + 1).padStart(2, '0')} /{' '}
                  {String(visiblePhotos.length).padStart(2, '0')}
                </span>
                {activePhotoForHud && (
                  <span className="bb-carousel-hint">
                    {activePhotoForHud.shoot} &middot; Scroll or click to expand
                  </span>
                )}
              </div>
              <div className="bb-carousel-track" aria-hidden="true">
                <span className="bb-carousel-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>

            <div className="bb-carousel-actions-right">
              <div className="bb-carousel-btns">
                <button
                  type="button"
                  onClick={() => scrollToCard(carouselIndex - 1)}
                  className="bb-carousel-btn"
                  aria-label="Previous photograph"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCard(carouselIndex + 1)}
                  className="bb-carousel-btn"
                  aria-label="Next photograph"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <Link href="/photography" className="bb-carousel-archive-link">
                <span>All {PHOTO_ITEMS.length} Photos</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Multi-Discipline Proof of Concept Showcase (Music, Photo, Drone & Video) */}
        <div className="bb-ventures-wrap">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-10 h-[1.5px] bg-cyan-400" aria-hidden="true" />
                <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                  Proof Across Every Medium // Audio, Photo, Drone &amp; Video
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-white">
                Studio Masters, Live Lenses &amp; Aerial Reels.
              </h3>
            </div>
          </div>

          <div className="bb-subpage-grid-2">
            <article className="bb-dope-card bb-dope-cyan">
              <div className="bb-card-backdrop" aria-hidden="true">
                <img
                  src="/images/backdrops/studio-analog-console.webp"
                  alt=""
                  className="bb-card-backdrop-img"
                  loading="lazy"
                />
                <div className="bb-card-backdrop-scrim" />
              </div>
              <div className="bb-dope-topline" aria-hidden="true" />
              <div className="bb-service-head relative z-10">
                <div className="bb-custom-art-frame">
                  <img
                    src="/images/badges/studio-console.webp"
                    alt="Studio mixing and mastering console emblem"
                    width={200}
                    height={200}
                    className="bb-custom-art-img"
                  />
                </div>
                <span className="bb-subpage-card-meta">10 Playable Tracks &middot; -14 LUFS / EBU R128</span>
              </div>
              <div className="relative z-10">
                <h4 className="bb-subpage-card-title">Mastered Music &amp; Sync Proof</h4>
                <p className="bb-subpage-card-body">
                  Audition 7 one-stop ASCAP pre-cleared masters plus 3 vocal collaborations directly in the studio console—engineered for streaming (-14 LUFS) and broadcast TV (EBU R128).
                </p>
                <div className="bb-faq-links mt-4">
                  <a href="#audio-proof" className="bb-faq-link">
                    Listen in Console &rarr;
                  </a>
                  <Link href="/knoxville-mixing-mastering" className="bb-faq-link">
                    $75 Mastering Specs &rarr;
                  </Link>
                </div>
              </div>
            </article>

            <article className="bb-dope-card bb-dope-gold">
              <div className="bb-card-backdrop" aria-hidden="true">
                <img
                  src="/images/backdrops/concert-stage-laser.webp"
                  alt=""
                  className="bb-card-backdrop-img"
                  loading="lazy"
                />
                <div className="bb-card-backdrop-scrim" />
              </div>
              <div className="bb-dope-topline" aria-hidden="true" />
              <div className="bb-service-head relative z-10">
                <div className="bb-custom-art-frame">
                  <img
                    src="/images/badges/concert-photo.webp"
                    alt="Concert and artist photography cinema lens emblem"
                    width={200}
                    height={200}
                    className="bb-custom-art-img"
                  />
                </div>
                <span className="bb-subpage-card-meta">40 Curated Selects &middot; Touring &amp; Press</span>
              </div>
              <div className="relative z-10">
                <h4 className="bb-subpage-card-title">Live Concert &amp; Artist Photography</h4>
                <p className="bb-subpage-card-body">
                  Full-resolution amphitheater, club, and festival proof featuring 311, Stick Figure, Iya Terra, Little Stranger, Matt Poynter at Salvage Station, Chalk Dinosaur, and Camp Reggae.
                </p>
                <div className="bb-faq-links mt-4">
                  <Link href="/photography" className="bb-faq-link">
                    Open 40-Photo Archive &rarr;
                  </Link>
                  <Link href="/concert-artist-photography-knoxville" className="bb-faq-link">
                    Book Knoxville Shoot &rarr;
                  </Link>
                </div>
              </div>
            </article>

            <article className="bb-dope-card bb-dope-emerald">
              <div className="bb-card-backdrop" aria-hidden="true">
                <img
                  src="/images/backdrops/knoxville-sunsphere-aerial.webp"
                  alt=""
                  className="bb-card-backdrop-img"
                  loading="lazy"
                />
                <div className="bb-card-backdrop-scrim" />
              </div>
              <div className="bb-dope-topline" aria-hidden="true" />
              <div className="bb-service-head relative z-10">
                <div className="bb-custom-art-frame">
                  <img
                    src="/images/badges/aerial-tech.webp"
                    alt="FAA Part 107 commercial drone and aerial media emblem"
                    width={200}
                    height={200}
                    className="bb-custom-art-img"
                  />
                </div>
                <span className="bb-subpage-card-meta">FAA Part 107 &middot; 4K Aerial Media</span>
              </div>
              <div className="relative z-10">
                <h4 className="bb-subpage-card-title">FAA Part 107 Drone &amp; Aerial Proof</h4>
                <p className="bb-subpage-card-body">
                  Licensed commercial 4K drone cinematography, Knoxville venue sweeps, festival crowd flyovers, and regional commercial aerials operated by Alexander Blue through Fly Scruffy City.
                </p>
                <div className="bb-faq-links mt-4">
                  <a
                    href="https://flyscruffycity.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bb-faq-link"
                  >
                    View Fly Scruffy City &rarr;
                  </a>
                  <Link href="/contact" className="bb-faq-link">
                    Book Aerial Shoot &rarr;
                  </Link>
                </div>
              </div>
            </article>

            <article className="bb-dope-card bb-dope-violet">
              <div className="bb-card-backdrop" aria-hidden="true">
                <img
                  src="/images/backdrops/aerial-night-skyline.webp"
                  alt=""
                  className="bb-card-backdrop-img"
                  loading="lazy"
                />
                <div className="bb-card-backdrop-scrim" />
              </div>
              <div className="bb-dope-topline" aria-hidden="true" />
              <div className="bb-service-head relative z-10">
                <div className="bb-custom-art-frame">
                  <img
                    src="/images/badges/creative-tech.webp"
                    alt="Live stage, studio, and aerial video reels emblem"
                    width={200}
                    height={200}
                    className="bb-custom-art-img"
                  />
                </div>
                <span className="bb-subpage-card-meta">4K Stage &middot; Studio &middot; Aerial Reels</span>
              </div>
              <div className="relative z-10">
                <h4 className="bb-subpage-card-title">Live Stage, Studio &amp; Aerial Video Reels</h4>
                <p className="bb-subpage-card-body">
                  Multi-cam live performance reels, West Knoxville studio session captures, and 4K aerial highlight cuts paired with mastered audio—private screeners available on request.
                </p>
                <div className="bb-faq-links mt-4">
                  <a href="#video-proof" className="bb-faq-link">
                    Watch 4 Music Videos &rarr;
                  </a>
                  <Link href="/contact" className="bb-faq-link">
                    Request Aerial / Event Reel &rarr;
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Interactive Music Video & Visualizer Proof Stage */}
        <div id="video-proof" className="bb-ventures-wrap">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-10 h-[1.5px] bg-cyan-400" aria-hidden="true" />
                <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                  Music Videos &amp; Visualizers // Alexander Blue
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-white">
                Watch the Official Releases.
              </h3>
            </div>
            <span className="text-xs font-mono text-white/60">
              Now Selected: {activeVideo.title} ({activeVideo.format})
            </span>
          </div>

          <div className="bb-video-stage">
            <div className="bb-video-frame">
              {isVideoLoaded ? (
                <iframe
                  key={activeVideo.youtubeId}
                  src={`${activeVideo.embedUrl}&autoplay=1`}
                  title={`${activeVideo.title} — ${activeVideo.artist}`}
                  className="bb-video-iframe"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => handleSelectVideo(activeVideo)}
                  className="bb-video-facade"
                  aria-label={`Play ${activeVideo.title} by ${activeVideo.artist}`}
                >
                  <img
                    src={activeVideo.thumbnailUrl}
                    alt={`${activeVideo.title} — ${activeVideo.artist} music video thumbnail`}
                    className="bb-video-thumb"
                    loading="lazy"
                  />
                  <span className="bb-video-play-btn">
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>Play {activeVideo.title}</span>
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="bb-video-grid" role="group" aria-label="Select a music video to play">
            {MUSIC_VIDEOS.map((video) => {
              const isSelected = activeVideo.id === video.id;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => handleSelectVideo(video)}
                  aria-pressed={isSelected}
                  className={`bb-video-card ${isSelected ? 'bb-video-card-active' : ''}`}
                >
                  <img
                    src={video.thumbnailUrl}
                    alt={`${video.title} — ${video.artist}`}
                    className="bb-video-card-thumb"
                    loading="lazy"
                  />
                  <span className="bb-video-card-body">
                    <span className="bb-video-card-meta">
                      {video.format} &middot; {video.artist}
                    </span>
                    <span className="bb-video-card-title">{video.title}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <PhotoLightbox
        photos={visiblePhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
        onBookShoot={handleBookShoot}
      />
    </section>
  );
}
