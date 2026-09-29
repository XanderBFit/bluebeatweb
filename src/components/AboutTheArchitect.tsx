'use client';

import { motion } from 'framer-motion';
import { Piano, Radio, Plane, Code, Disc3, Shield, ArrowUpRight } from 'lucide-react';

export default function AboutTheArchitect() {
  const pillars = [
    {
      icon: Piano,
      label: "Classical Pianist & Composer",
      detail: "30+ years at the keys. From intimate neo-classical piano to cinematic trailer scoring and jazz improvisation."
    },
    {
      icon: Plane,
      label: "FAA Part 107 Drone Pilot",
      detail: "Commercial aerial videography & gimbal cinematography capturing dramatic Appalachian topography and commercial estates."
    },
    {
      icon: Radio,
      label: "Host of Simmer Down Central",
      detail: "Voted #1 Best DJ & #1 Best Podcast in Knoxville. Deep crates of dub, reggae, funk, and world rhythms on WUTK 90.3 & WOZO 103.9 FM."
    },
    {
      icon: Code,
      label: "Software & AI Technologist",
      detail: "Creator of Sync Pilot & SyncMeta — building software, audio analysis tools, and multi-agent workflows for the next era of music."
    }
  ];

  return (
    <section id="about" className="section bg-[#050914] relative overflow-hidden">
      {/* Ambient Radial Lighting */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Section Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-[1.5px] bg-cyan-400" />
              <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                The Architect // Alex Hamrick
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-8 leading-tight">
              Where Technical Precision Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">Creative Chaos</span>.
            </h2>

            <div className="space-y-6 text-white/70 text-base sm:text-lg font-sans leading-relaxed">
              <p>
                Founded by <strong className="text-white">Alex Hamrick</strong> (also known as <strong className="text-cyan-300">Alexander Blue</strong> and on-air as <strong className="text-cyan-300">DJ Blue</strong>), Blue Beat Productions is a Knoxville studio designed for artists, directors, and brands who demand more than cookie-cutter media.
              </p>
              <p>
                Alex is a true polymath: a classically trained pianist with over three decades behind the keyboard, an FAA-certified commercial drone pilot, an ASCAP publisher composing sync cues for broadcast, and the resident co-host of Knoxville’s #1 radio show &amp; podcast, <em className="text-white">Simmer Down Central</em>.
              </p>
              <p className="text-white/60 text-sm">
                Combining systems engineering with pure artistic unpredictability, the studio operates at the nexus of sound engineering, cinematic visual media, and proprietary music technology like <span className="text-white font-mono">Sync Pilot</span>.
              </p>
            </div>

            {/* Quick Stat Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/10">
              <div>
                <span className="font-display text-3xl sm:text-4xl font-black text-cyan-400 block">30+</span>
                <span className="text-xs font-mono text-white/50 uppercase tracking-wider">Years Piano &amp; Score</span>
              </div>
              <div>
                <span className="font-display text-3xl sm:text-4xl font-black text-cyan-400 block">Pt. 107</span>
                <span className="text-xs font-mono text-white/50 uppercase tracking-wider">FAA Commercial UAS</span>
              </div>
              <div>
                <span className="font-display text-3xl sm:text-4xl font-black text-cyan-400 block">#1 DJ</span>
                <span className="text-xs font-mono text-white/50 uppercase tracking-wider">Blank News 2026</span>
              </div>
              <div>
                <span className="font-display text-3xl sm:text-4xl font-black text-cyan-400 block">#1 Pod</span>
                <span className="text-xs font-mono text-white/50 uppercase tracking-wider">Simmer Down Central</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 4 Disciplines Matrix */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 grid grid-cols-1 gap-4"
          >
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.label}
                  className="p-6 rounded-2xl glass-card bg-white/[0.02] border border-white/5 hover:border-cyan-500/40 hover:bg-white/[0.04] transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-display text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {pillar.label}
                      </h4>
                      <p className="text-sm font-sans text-white/60 leading-relaxed mt-1">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Studio Safe Space Card */}
            <div className="p-5 rounded-2xl border border-emerald-500/20 bg-emerald-950/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-xs font-sans text-emerald-200">
                  Knoxville Studio: 301 Cheshire Drive • Safe Space for LGBTQ+ &amp; Indie Creators
                </span>
              </div>
              <a
                href="#inquiry"
                className="text-xs font-mono text-emerald-300 hover:text-white flex items-center gap-1 uppercase tracking-wider flex-shrink-0 ml-2"
              >
                <span>Visit</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
