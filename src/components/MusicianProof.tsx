'use client';

import { CheckCircle2, ArrowRight } from 'lucide-react';

interface ChopsPillar {
  category: string;
  name: string;
  role: string;
  description: string;
}

const studioChops: ChopsPillar[] = [
  {
    category: 'SESSION KEYBOARDS',
    name: 'Expressive Keys & Piano Tracking',
    role: 'Classical, Jazz, Neo-Soul & Cinematic Pop',
    description: 'Decades of keyboard muscle memory. Custom piano arrangements, dynamic chord voicings, melodic top-lines, and authentic pocket comping that breathe life into your production.'
  },
  {
    category: 'MULTITRACK MIXING',
    name: 'Precision Stem Mixing',
    role: 'Stereo Dimension, Balance & Vocal Polish',
    description: 'Surgical frequency isolation, tight low-end kick and bass cohesion, drum transient shaping, and transparent spatial depth that translates across every playback system.'
  },
  {
    category: 'AUDIO MASTERING',
    name: 'Streaming & Broadcast Mastering',
    role: '-14 LUFS Calibrated Loudness & True-Peak Control',
    description: 'Commercial release polish delivering impact, tonal balance, and competitive loudness. Mastered strictly for streaming platforms (Spotify/Apple Music) and television broadcast.'
  },
  {
    category: 'SYNC COMPOSITION',
    name: 'Bespoke Scoring & ASCAP Sync Cues',
    role: 'Film, TV, Commercial & Gaming Placements',
    description: '100% pre-cleared, one-stop sync music catalog. Bespoke thematic compositions and dynamic bumpers tailored to match your scene cuts and visual narrative.'
  },
  {
    category: 'SESSION PLAYERS',
    name: 'Knoxville Rhythm Section Network',
    role: 'Live Drums, Upright & Electric Bass, Guitars',
    description: 'Need authentic groove instead of programmed samples? Direct access to elite local session players for live pocket drums, acoustic/electric bass, and layered rhythm tracking.'
  },
  {
    category: 'DELIVERY STANDARDS',
    name: 'Lossless Stems & 48-Hour Turnaround',
    role: '24-Bit / 96kHz & 16-Bit / 44.1kHz Formats',
    description: 'Rapid turnaround with 3 included revision passes on every master. Delivered as pristine uncompressed WAV multitracks, ready to drag-and-drop straight into your DAW.'
  }
];

export default function MusicianProof() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-cta') || document.getElementById('inquiry');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="studio-gear" className="relative bg-[#030611] py-28 overflow-hidden border-t border-white/5">
      {/* Lighting Gradients */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-[1440px] mx-auto px-[var(--gutter)] relative z-10">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-cyan-400" />
              <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                KNOXVILLE&apos;S AWARD-WINNING STUDIO // MUSICIANSHIP &amp; CHOPS
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white">
              The Chops Behind The Console.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-white/70 leading-relaxed font-sans">
            Great records aren&apos;t made by algorithms or presets. They demand musicality, surgical engineering, and 30+ years of active keyboard performance.
          </p>
        </div>

        {/* 4 Proof Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
            <span className="font-display text-4xl sm:text-5xl font-black text-cyan-400 mb-2">30+</span>
            <div>
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Years Behind Keys</h3>
              <p className="text-xs text-white/50 font-sans mt-1">Classical foundation, jazz improvisation &amp; modern session keys.</p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
            <span className="font-display text-4xl sm:text-5xl font-black text-cyan-400 mb-2">ASCAP</span>
            <div>
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Pre-Cleared Catalog</h3>
              <p className="text-xs text-white/50 font-sans mt-1">100% one-stop sync cues ready for commercial and film placement.</p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
            <span className="font-display text-4xl sm:text-5xl font-black text-cyan-400 mb-2">Best DJ</span>
            <div>
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Blank News 2026</h3>
              <p className="text-xs text-white/50 font-sans mt-1">Voted Best DJ &amp; co-host of Best Podcast, Simmer Down Central.</p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
            <span className="font-display text-4xl sm:text-5xl font-black text-cyan-400 mb-2">48h</span>
            <div>
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Master Turnaround</h3>
              <p className="text-xs text-white/50 font-sans mt-1">Dependable delivery with 3 revision passes included on every track.</p>
            </div>
          </div>
        </div>

        {/* Core Production Disciplines Showcase */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Studio Chops &amp; Production Disciplines
            </h3>
            <span className="text-xs font-mono text-cyan-400/80">Available for Every Session &amp; Release</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studioChops.map((item, index) => (
              <div
                key={index}
                className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#081022] to-[#030612] border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400/80 uppercase mb-2 block">
                    {item.category}
                  </span>
                  <h4 className="font-display text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {item.name}
                  </h4>
                  <div className="text-xs font-mono text-cyan-300/60 mb-4">
                    {item.role}
                  </div>
                  <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Session Musician Capabilities Box */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-cyan-950/30 via-[#060c1d] to-blue-950/30 border border-cyan-500/20 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono font-bold tracking-widest text-cyan-400 uppercase mb-2 block">
              FOR-HIRE SESSION MUSICIANS // REMOTE TRACKING
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-bold text-white mb-3">
              Need Real Keys, Bass, or Drums On Your Track?
            </h3>
            <p className="text-sm text-white/70 font-sans leading-relaxed">
              Send your demo or scratch guide. Alex Hamrick will track custom session keys, piano arrangements, or synth lines. Or tap into our Knoxville studio rhythm section for live pocket drums and bass. Delivered as 24-bit/96kHz WAVs ready to drag into your session.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-4 text-xs font-mono text-cyan-300">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> 48-72h Turnaround</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> Clean Uncompressed Stems</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> 100% Work-For-Hire Agreement</span>
            </div>
          </div>

          <button
            onClick={scrollToContact}
            className="py-4 px-8 rounded-xl bg-cyan-400 text-black font-bold text-sm hover:bg-cyan-300 transition-all shadow-xl shadow-cyan-400/20 flex items-center gap-2 flex-shrink-0 cursor-pointer"
          >
            <span>Book Session Musicians</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
