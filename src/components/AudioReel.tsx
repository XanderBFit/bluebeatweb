'use client';

import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Sparkles, ArrowUpRight, Music, Radio } from 'lucide-react';

export interface Track {
  id: string;
  title: string;
  genre: string;
  bpm: string;
  key: string;
  src: string;
  description: string;
  useCase: string;
}

export const tracks: Track[] = [
  {
    id: 'dont-lose-your-groove',
    title: "Don't Lose Your Groove",
    genre: "Sync Funk / TV Promo",
    bpm: "112 BPM",
    key: "E Minor",
    src: "/audio/dont-lose-your-groove.mp3",
    description: "Punchy live basslines, tight drum grooves, and energetic horn stabs tailored for commercial sync placement and sports broadcast teasers.",
    useCase: "Commercials, Sports Bumpers, Upbeat Trailers"
  },
  {
    id: 'euphoric-distraction',
    title: "Euphoric Distraction",
    genre: "Cinematic Downtempo",
    bpm: "94 BPM",
    key: "G Minor",
    src: "/audio/euphoric-distraction.mp3",
    description: "Atmospheric analog synthesizers and emotive neo-classical piano chords designed for film drama, high-end automotive, and luxury brand scoring.",
    useCase: "Feature Films, Documentaries, Luxury Visuals"
  },
  {
    id: 'so-damn-easy',
    title: "So Damn Easy",
    genre: "Neo-Soul / Pop",
    bpm: "88 BPM",
    key: "A Major",
    src: "/audio/so-damn-easy.mp3",
    description: "Velvet electric keys, organic humanized pocket rhythm, and radio-ready production built on Alex's decades of keyboard musicianship.",
    useCase: "Streaming Series, Lifestyle Branding, Radio Sync"
  },
  {
    id: 'the-get-down',
    title: "The Get Down",
    genre: "Upbeat Groove / Commercial",
    bpm: "118 BPM",
    key: "D Minor",
    src: "/audio/the-get-down.mp3",
    description: "High-octane funk-rock drive built for television promos, high-energy festival announcements, and athletic brand campaigns.",
    useCase: "TV Promos, Action Stings, Campaign Anthems"
  }
];

export default function AudioReel() {
  const [activeTrack, setActiveTrack] = useState<Track>(tracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, activeTrack]);

  const handleTrackSelect = (track: Track) => {
    if (activeTrack.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setActiveTrack(track);
      setIsPlaying(true);
      setCurrentTime(0);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleLicenseClick = (e: React.MouseEvent, track: Track) => {
    e.stopPropagation();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('bluebeat:select-track', { detail: { trackTitle: track.title } })
      );
      const inquirySection = document.getElementById('inquiry');
      if (inquirySection) {
        inquirySection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <section id="music" className="relative bg-[#030712] py-32 overflow-hidden border-t border-white/5">
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src={activeTrack.src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleTimeUpdate}
        onEnded={() => {
          const nextIndex = (tracks.findIndex((t) => t.id === activeTrack.id) + 1) % tracks.length;
          setActiveTrack(tracks[nextIndex]);
        }}
        preload="metadata"
      />

      <div className="max-w-[1440px] mx-auto px-[var(--gutter)] relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-12 h-[1px] bg-cyan-400" />
              <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                ASCAP Master Catalog // Sync Licensing
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl md:text-7xl font-bold tracking-tight text-white"
            >
              Original Music &amp; Sync
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-md text-base text-white/60 leading-relaxed font-sans"
          >
            Broadcast-ready cues, custom cues, and sonic branding crafted by Alexander Blue at Blue Beat Studios in Knoxville. All cues pre-cleared for rapid worldwide sync.
          </motion.p>
        </div>

        {/* Master Player Console */}
        <div className="glass-panel p-8 md:p-12 mb-12 relative overflow-hidden backdrop-blur-2xl border border-white/10 rounded-3xl bg-gradient-to-b from-[#091124] to-[#040814] shadow-2xl">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 blur-3xl pointer-events-none rounded-full" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 blur-3xl pointer-events-none rounded-full" />

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-8 border-b border-white/10">
            {/* Now Playing Info */}
            <div className="flex items-center gap-6 w-full lg:w-auto">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 text-black flex items-center justify-center shadow-lg shadow-cyan-500/25 hover:scale-105 active:scale-95 transition-all duration-300 flex-shrink-0"
                aria-label={isPlaying ? 'Pause Track' : 'Play Track'}
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8 fill-black" />
                ) : (
                  <Play className="w-8 h-8 fill-black ml-1" />
                )}
              </button>

              <div>
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-mono font-bold tracking-wider uppercase border border-cyan-500/30">
                    {activeTrack.genre}
                  </span>
                  <span className="text-xs text-white/50 font-mono">
                    {activeTrack.bpm} • {activeTrack.key}
                  </span>
                </div>
                <h3 className="font-display text-2xl md:text-4xl font-bold text-white tracking-tight">
                  {activeTrack.title}
                </h3>
                <p className="text-sm text-white/60 font-sans mt-1 max-w-xl">
                  {activeTrack.description}
                </p>
                <p className="text-xs text-cyan-300/80 font-mono mt-2">
                  Ideal Sync: {activeTrack.useCase}
                </p>
              </div>
            </div>

            {/* Visualizer Wave Animation & Controls */}
            <div className="flex items-center gap-6 w-full lg:w-auto justify-between lg:justify-end">
              <div className="flex items-center gap-1.5 h-12 px-6 py-2 rounded-2xl bg-white/5 border border-white/10">
                {[45, 80, 55, 100, 35, 90, 65, 95, 50, 85, 75, 40, 70, 55].map((h, i) => (
                  <motion.div
                    key={i}
                    animate={
                      isPlaying
                        ? {
                            height: [`${h * 0.25}%`, `${h}%`, `${h * 0.35}%`],
                          }
                        : { height: '18%' }
                    }
                    transition={{
                      duration: 0.5 + (i % 4) * 0.15,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-1.5 bg-gradient-to-t from-blue-500 to-cyan-400 rounded-full"
                    style={{ minHeight: '6px' }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={toggleMute}
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors border border-white/10"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5" />}
                </button>

                <button
                  onClick={(e) => handleLicenseClick(e, activeTrack)}
                  className="btn-primary text-xs py-3 px-5 bg-cyan-400 text-black font-bold hover:bg-cyan-300 transition-all flex items-center gap-1.5 shadow-md shadow-cyan-400/20"
                >
                  <span>License Track</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Time & Timeline Scrubber */}
          <div className="pt-8 flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs font-mono text-white/60">
              <span className="text-cyan-400 font-bold">{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400 transition-all"
              aria-label="Seek track position"
            />
          </div>
        </div>

        {/* Track Playlist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tracks.map((track) => {
            const isSelected = activeTrack.id === track.id;
            return (
              <div
                key={track.id}
                onClick={() => handleTrackSelect(track)}
                className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between group ${
                  isSelected
                    ? 'bg-cyan-950/30 border-cyan-400 shadow-xl shadow-cyan-500/10'
                    : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/15'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                      isSelected && isPlaying
                        ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/30'
                        : 'bg-white/10 text-white group-hover:bg-white group-hover:text-black'
                    }`}
                  >
                    {isSelected && isPlaying ? (
                      <Pause className="w-5 h-5 fill-current" />
                    ) : (
                      <Play className="w-5 h-5 ml-0.5 fill-current" />
                    )}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-cyan-300/80 block mb-0.5">
                      {track.genre}
                    </span>
                    <h4 className="font-display text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {track.title}
                    </h4>
                    <span className="text-xs text-white/40 font-mono">
                      {track.bpm} • {track.key}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={(e) => handleLicenseClick(e, track)}
                    className="px-3.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500 hover:text-black text-cyan-300 text-xs font-mono font-semibold transition-all border border-cyan-500/20 flex items-center gap-1"
                    title="License Track"
                  >
                    <span>License</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
