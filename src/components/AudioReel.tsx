'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  ArrowRight,
  Sliders,
} from 'lucide-react';
import { AUDIO_TRACKS, type AudioCategory, type AudioTrack } from '@/data/audioCatalog';
import { useAudioPlayer } from '@/context/AudioPlayerContext';
import { trackEvent } from '@/lib/analytics';

export type Track = AudioTrack;
export const tracks: Track[] = AUDIO_TRACKS;

type FilterTab = 'all' | AudioCategory;

function getTrackArtwork(category: AudioCategory): string {
  if (category === 'sync-funk') return '/images/badges/sync-publishing.webp';
  if (category === 'solo-masters') return '/images/badges/keys-virtuoso.webp';
  return '/images/badges/studio-console.webp';
}

export default function AudioReel() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const {
    activeTrack,
    isPlaying,
    isBuffering,
    currentTime,
    duration,
    isMuted,
    analyserRef,
    playTrack,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    toggleMute,
  } = useAudioPlayer();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bars = 28;
    const dataArray = new Uint8Array(analyserRef.current ? analyserRef.current.frequencyBinCount : 32);

    const drawFrame = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const analyser = analyserRef.current;
      let hasLiveSignal = false;
      if (isPlaying && analyser) {
        analyser.getByteFrequencyData(dataArray);
        for (let i = 0; i < dataArray.length; i++) {
          if (dataArray[i] > 2) {
            hasLiveSignal = true;
            break;
          }
        }
      }

      const gap = 3;
      const barWidth = Math.max(2, (w - gap * (bars - 1)) / bars);
      const grad = ctx.createLinearGradient(0, h, 0, 0);
      grad.addColorStop(0, '#0ea5e9');
      grad.addColorStop(0.58, '#22d3ee');
      grad.addColorStop(0.84, '#f59e0b');
      grad.addColorStop(1, '#fbbf24');

      for (let i = 0; i < bars; i++) {
        let ratio: number;
        if (hasLiveSignal) {
          const binIdx = Math.min(dataArray.length - 1, Math.floor((i / bars) * (dataArray.length * 0.85)));
          ratio = Math.max(0.14, dataArray[binIdx] / 255);
        } else if (isPlaying) {
          ratio = 0.25 + 0.55 * Math.abs(Math.sin(time * 0.004 + i * 0.48));
        } else {
          ratio = 0.14 + 0.08 * Math.sin(i * 0.7);
        }
        const barHeight = Math.max(4, ratio * (h - 4));
        const x = i * (barWidth + gap);
        const y = (h - barHeight) / 2;
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, barWidth, barHeight);
        if (ratio > 0.68) {
          ctx.fillStyle = '#fde68a';
          ctx.fillRect(x, Math.max(0, y - 2), barWidth, 2);
        }
      }
    };

    if (!isPlaying) {
      drawFrame(0);
      return;
    }

    const loop = (time: number) => {
      drawFrame(time);
      rafRef.current = window.requestAnimationFrame(loop);
    };

    rafRef.current = window.requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isPlaying, analyserRef]);

  const visibleTracks = AUDIO_TRACKS.filter((t) =>
    activeTab === 'all' ? true : t.category === activeTab
  );

  const handleStemInquiry = (track: AudioTrack) => {
    trackEvent('service_inquiry_click', { service_category: 'audio_reel_reference', track_title: track.title });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('bluebeat:select-track', { detail: { trackTitle: track.title } })
      );
      const contactSection = document.getElementById('contact-cta') || document.getElementById('inquiry');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const formatTime = (secs: number) => {
    if (!Number.isFinite(secs) || secs <= 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const syncCount = AUDIO_TRACKS.filter((t) => t.category === 'sync-funk').length;
  const soloCount = AUDIO_TRACKS.filter((t) => t.category === 'solo-masters').length;
  const collabCount = AUDIO_TRACKS.filter((t) => t.category === 'collaborations').length;

  return (
    <section
      id="audio-proof"
      aria-labelledby="audio-proof-heading"
      className="bb-music-section"
    >
      <div className="bb-music-ambient" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-[var(--gutter)] relative z-10">
        <div className="bb-music-header">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-10 h-[2px] bg-cyan-400" aria-hidden="true" />
              <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                100% Human Studio Masters &middot; Plays Site-Wide
              </span>
            </div>
            <h2
              id="audio-proof-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white"
            >
              Listen First.
            </h2>
          </div>

          <div className="bb-filter-row" role="group" aria-label="Filter studio playlist">
            {(
              [
                { id: 'all', label: `All (${AUDIO_TRACKS.length})` },
                { id: 'sync-funk', label: `Sync & Funk (${syncCount})` },
                { id: 'solo-masters', label: `Solo Masters (${soloCount})` },
                { id: 'collaborations', label: `Collabs (${collabCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`bb-filter-pill ${activeTab === tab.id ? 'bb-filter-pill-active' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Unified Studio Streaming Deck (Left: Now Playing Console · Right: Compact Playlist) */}
        <div className="bb-music-deck">
          {/* Left: Now Playing Stage */}
          <div className="bb-music-stage">
            <div className="bb-console-telemetry">
              <span className="bb-console-label">
                <span className={`bb-console-led ${isPlaying ? 'bb-console-led-active' : ''}`} aria-hidden="true" />
                <span>MASTERING CONSOLE // CH 01-02</span>
              </span>
              <span className="bb-console-specs">
                24-BIT / 96KHZ &middot; -14 LUFS &middot; {isPlaying ? 'SIGNAL LIVE' : 'STANDBY'}
              </span>
            </div>

            <div className="bb-music-stage-top">
              <div className={`bb-music-art-wrap ${isPlaying ? 'bb-music-art-playing' : ''}`}>
                <img
                  src={getTrackArtwork(activeTrack.category)}
                  alt={`${activeTrack.title} studio artwork`}
                  width={200}
                  height={200}
                  className="bb-music-art-img"
                />
              </div>

              <div className="bb-music-now-meta">
                <div className="bb-music-badges">
                  <span className={activeTrack.isOneStopAscap ? 'bb-rights-ascap' : 'bb-rights-collab'}>
                    {activeTrack.rightsLabel}
                  </span>
                  <span className="bb-music-specs">
                    {activeTrack.bpm} &bull; {activeTrack.key}
                  </span>
                </div>
                <h3 className="bb-music-track-title">{activeTrack.title}</h3>
                <p className="bb-music-track-artist">
                  {activeTrack.artists} &mdash; {activeTrack.creditRole}
                </p>
                <p className="bb-music-track-desc">{activeTrack.description}</p>
              </div>
            </div>

            {/* Live Frequency Spectrum + Production Note */}
            <div className="bb-music-meter-row">
              <div className="bb-audio-canvas-wrap bb-music-canvas-wide" aria-hidden="true">
                <canvas ref={canvasRef} width={280} height={42} className="bb-audio-canvas" />
              </div>
              <div className="bb-music-chops-note">
                <span className="bb-music-chops-kicker">
                  <Sliders className="w-3 h-3" aria-hidden="true" />
                  <span>Mix &amp; Master Notes</span>
                </span>
                <p className="bb-music-chops-text">{activeTrack.productionChops}</p>
              </div>
            </div>

            {/* Scrubber */}
            <div className="bb-music-scrubber">
              <span className="bb-dock-time">{formatTime(currentTime)}</span>
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={(e) => seek(parseFloat(e.target.value))}
                className="bb-dock-range"
                aria-label="Seek active track"
                aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
              />
              <span className="bb-dock-time">{isBuffering ? '...' : formatTime(duration)}</span>
            </div>

            {/* Transport Controls + Direct Licensing CTA */}
            <div className="bb-music-controls-row">
              <div className="bb-music-transport-group">
                <button
                  type="button"
                  onClick={prevTrack}
                  className="bb-music-ctrl-btn"
                  aria-label="Previous track"
                >
                  <SkipBack className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="bb-music-play-main"
                  aria-label={isPlaying ? `Pause ${activeTrack.title}` : `Play ${activeTrack.title}`}
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Play className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={nextTrack}
                  className="bb-music-ctrl-btn"
                  aria-label="Next track"
                >
                  <SkipForward className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="bb-music-ctrl-btn"
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleStemInquiry(activeTrack)}
                className="bb-music-license-cta"
              >
                <span>License or Hire This Sound</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: Compact Scrollable Studio Playlist (Zero Giant Rectangular Boxes) */}
          <div className="bb-music-playlist" role="group" aria-label="Studio master tracks">
            <div className="bb-music-playlist-head">
              <span>Studio Queue ({visibleTracks.length})</span>
              <span>-14 LUFS &middot; 24-Bit WAV</span>
            </div>
            <div className="bb-music-playlist-rows">
              {visibleTracks.map((track, idx) => {
                const isSelected = activeTrack.id === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => playTrack(track)}
                    aria-pressed={isSelected && isPlaying}
                    aria-label={`${isSelected && isPlaying ? 'Pause' : 'Play'} ${track.title} by ${track.artists}`}
                    className={`bb-music-row ${isSelected ? 'bb-music-row-active' : ''}`}
                  >
                    <span className="bb-music-row-num">
                      {isSelected && isPlaying ? (
                        <span className="bb-dock-eq" aria-hidden="true">
                          <span className="bb-dock-eq-bar" />
                          <span className="bb-dock-eq-bar" />
                          <span className="bb-dock-eq-bar" />
                        </span>
                      ) : (
                        String(idx + 1).padStart(2, '0')
                      )}
                    </span>

                    <span className="bb-music-row-info">
                      <span className="bb-music-row-title">{track.title}</span>
                      <span className="bb-music-row-sub">
                        {track.artists} &middot; {track.genre}
                      </span>
                    </span>

                    <span className="bb-music-row-right">
                      <span className="bb-music-row-bpm">{track.bpm}</span>
                      <span className="bb-music-row-play" aria-hidden="true">
                        {isSelected && isPlaying ? (
                          <Pause className="w-3.5 h-3.5" />
                        ) : (
                          <Play className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
