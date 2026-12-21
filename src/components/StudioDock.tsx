'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ArrowUp,
  Calendar,
  ListMusic,
  Menu,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useAudioPlayer } from '@/context/AudioPlayerContext';
import { trackEvent } from '@/lib/analytics';

type OpenPanel = 'none' | 'nav' | 'queue';

const NAV_ITEMS = [
  { name: 'Home', href: '/', hash: null },
  { name: 'Mixing & Mastering', href: '/knoxville-mixing-mastering', hash: null },
  { name: 'Recording Studio', href: '/knoxville-recording-studio', hash: null },
  { name: 'Concert Photo', href: '/concert-artist-photography-knoxville', hash: null },
  { name: 'Photography (40)', href: '/photography', hash: null },
  { name: 'Music Masters', href: '/#audio-proof', hash: '#audio-proof' },
  { name: 'Capabilities', href: '/#capabilities', hash: '#capabilities' },
  { name: 'About Alexander Blue', href: '/about', hash: null },
];

function formatTime(secs: number): string {
  if (!Number.isFinite(secs) || secs <= 0) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function StudioDock() {
  const pathname = usePathname();
  const isHome = pathname === '/' || pathname === '';
  const [openPanel, setOpenPanel] = useState<OpenPanel>('none');
  const [showTopBtn, setShowTopBtn] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);

  const {
    tracks,
    activeTrack,
    isPlaying,
    isBuffering,
    currentTime,
    duration,
    isMuted,
    progress,
    playTrack,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    toggleMute,
  } = useAudioPlayer();

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (openPanel === 'none') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenPanel('none');
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setOpenPanel('none');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [openPanel]);

  const scrollToTop = () => {
    setOpenPanel('none');
    window.dispatchEvent(new CustomEvent('bluebeat:scroll-top'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, hash: string | null) => {
    setOpenPanel('none');
    if (isHome && href === '/') {
      e.preventDefault();
      scrollToTop();
      return;
    }
    if (isHome && hash) {
      e.preventDefault();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const togglePanel = (panel: Exclude<OpenPanel, 'none'>) => {
    setOpenPanel((prev) => (prev === panel ? 'none' : panel));
  };

  return (
    <div ref={dockRef} className="bb-dock-anchor">
      {/* Expandable Pop-up Panel (Navigation or Persistent Music Queue) */}
      {openPanel === 'nav' && (
        <nav aria-label="Primary Navigation" className="bb-dock-popover bb-dock-popover-nav">
          <div className="bb-dock-popover-head">
            <div className="bb-dock-popover-brand">
              <span className="bb-dock-pulse-wrap" aria-hidden="true">
                <img
                  src="/images/badges/brand-orb.webp"
                  alt=""
                  width={200}
                  height={200}
                  className="bb-dock-brand-img"
                />
              </span>
              <div>
                <p className="bb-dock-popover-title">BLUE BEAT</p>
                <p className="bb-dock-popover-sub">Alexander Blue &middot; Knoxville, TN</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpenPanel('none')}
              className="bb-dock-close-btn"
              aria-label="Close navigation menu"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="bb-dock-nav-list">
            {NAV_ITEMS.map((item) => {
              const isActive =
                (item.href === '/' && isHome) ||
                (item.href !== '/' && !item.hash && pathname === item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.hash)}
                  className={`bb-dock-nav-link ${isActive ? 'bb-dock-nav-link-active' : ''}`}
                >
                  <span>{item.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              );
            })}
          </div>

          <div className="bb-dock-nav-actions">
            <Link
              href={isHome ? '#contact-cta' : '/contact'}
              onClick={(e) => {
                trackEvent('cta_click', { location: 'studio_dock' });
                handleNavClick(e, isHome ? '#contact-cta' : '/contact', isHome ? '#contact-cta' : null);
              }}
              className="bb-dock-cta-primary"
            >
              <span>Book Studio or Shoot</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <a
              href="https://calendar.app.google/SgTtTgjjYob5RnHUA"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent('consultation_booking_click', { location: 'studio_dock' });
                setOpenPanel('none');
              }}
              className="bb-dock-cta-secondary"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Book Video Call</span>
            </a>
          </div>
        </nav>
      )}

      {openPanel === 'queue' && (
        <section
          aria-label="Persistent Studio Music Player Queue"
          className="bb-dock-popover bb-dock-popover-queue"
        >
          <div className="bb-dock-popover-head">
            <div>
              <p className="bb-dock-queue-kicker">
                {isPlaying ? 'Now Playing · Studio Masters' : 'Studio Masters · 10 Human Tracks'}
              </p>
              <p className="bb-dock-popover-title">{activeTrack.title}</p>
              <p className="bb-dock-popover-sub">
                {activeTrack.artists} &middot; {activeTrack.bpm} &middot; {activeTrack.key}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpenPanel('none')}
              className="bb-dock-close-btn"
              aria-label="Close music queue"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Full Scrubber + Transport inside Queue Popover */}
          <div className="bb-dock-scrubber-row">
            <span className="bb-dock-time">{formatTime(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={(e) => seek(parseFloat(e.target.value))}
              className="bb-dock-range"
              aria-label="Seek current track"
              aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
            />
            <span className="bb-dock-time">{formatTime(duration)}</span>
            <button
              type="button"
              onClick={toggleMute}
              className="bb-dock-icon-btn"
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="bb-dock-tracklist">
            {tracks.map((track, idx) => {
              const isCurrent = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => playTrack(track)}
                  aria-pressed={isCurrent && isPlaying}
                  className={`bb-dock-track-item ${isCurrent ? 'bb-dock-track-item-active' : ''}`}
                >
                  <span className="bb-dock-track-idx">
                    {isCurrent && isPlaying ? (
                      <span className="bb-dock-eq" aria-hidden="true">
                        <span className="bb-dock-eq-bar" />
                        <span className="bb-dock-eq-bar" />
                        <span className="bb-dock-eq-bar" />
                      </span>
                    ) : (
                      String(idx + 1).padStart(2, '0')
                    )}
                  </span>
                  <span className="bb-dock-track-text">
                    <span className="bb-dock-track-name">{track.title}</span>
                    <span className="bb-dock-track-artist">{track.artists}</span>
                  </span>
                  <span className="bb-dock-track-bpm">{track.bpm}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Compact Persistent Bottom-Right Command Dock */}
      <div className="bb-dock-shell" role="region" aria-label="Blue Beat navigation and persistent audio player">
        <div className="bb-dock-progress-rail" aria-hidden="true">
          <span className="bb-dock-progress-fill" style={{ width: `${progress}%` }} />
        </div>

        {/* Compact Brand + Menu Toggle */}
        <button
          type="button"
          onClick={() => togglePanel('nav')}
          aria-expanded={openPanel === 'nav'}
          aria-label="Open Blue Beat site navigation"
          className={`bb-dock-brand-btn ${openPanel === 'nav' ? 'bb-dock-brand-btn-open' : ''}`}
        >
          <span className="bb-dock-pulse-wrap" aria-hidden="true">
            <img
              src="/images/badges/brand-orb.webp"
              alt=""
              width={200}
              height={200}
              className="bb-dock-brand-img"
            />
          </span>
          <span className="bb-dock-brand-word">BLUE BEAT</span>
          {openPanel === 'nav' ? (
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Menu className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>

        <span className="bb-dock-divider" aria-hidden="true" />

        {/* Persistent Music Player Cluster */}
        <div className="bb-dock-player">
          <button
            type="button"
            onClick={togglePlay}
            className="bb-dock-play-btn"
            aria-label={isPlaying ? `Pause ${activeTrack.title}` : `Play ${activeTrack.title}`}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => togglePanel('queue')}
            aria-expanded={openPanel === 'queue'}
            aria-label={`Open tracklist. Current track: ${activeTrack.title} by ${activeTrack.artists}`}
            className="bb-dock-track-btn"
          >
            <span className="bb-dock-now-row">
              {isPlaying && (
                <span className="bb-dock-eq" aria-hidden="true">
                  <span className="bb-dock-eq-bar" />
                  <span className="bb-dock-eq-bar" />
                  <span className="bb-dock-eq-bar" />
                </span>
              )}
              <span className="bb-dock-now-title">{activeTrack.title}</span>
            </span>
            <span className="bb-dock-now-sub">
              {isBuffering
                ? 'Loading master...'
                : isPlaying && duration > 0
                  ? `${formatTime(currentTime)} / ${formatTime(duration)}`
                  : activeTrack.artists}
            </span>
          </button>

          <div className="bb-dock-transport">
            <button
              type="button"
              onClick={prevTrack}
              className="bb-dock-icon-btn bb-dock-skip-prev"
              aria-label="Previous track"
            >
              <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextTrack}
              className="bb-dock-icon-btn"
              aria-label="Next track"
            >
              <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => togglePanel('queue')}
              aria-expanded={openPanel === 'queue'}
              className={`bb-dock-icon-btn ${openPanel === 'queue' ? 'bb-dock-icon-btn-active' : ''}`}
              aria-label="Toggle 10-track studio queue"
            >
              <ListMusic className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            {showTopBtn && (
              <button
                type="button"
                onClick={scrollToTop}
                className="bb-dock-icon-btn bb-dock-top-btn"
                aria-label="Scroll back to top"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
