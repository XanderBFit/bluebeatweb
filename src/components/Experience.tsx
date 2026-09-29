'use client';

import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { Music, Plane, Camera, Sliders, Cpu, ArrowUpRight } from 'lucide-react';

interface Capability {
  icon: any;
  tag: string;
  title: string;
  description: string;
  specs: string[];
}

const capabilities: Capability[] = [
  {
    icon: Music,
    tag: 'AUDIO & SYNC COMPOSITION',
    title: 'Custom Score & Sync Licensing',
    description:
      'Original compositions and pre-cleared sync cues anchored by Alex’s 30+ years of classical piano mastery. From atmospheric film scores to high-octane commercial funk and neo-soul.',
    specs: ['ASCAP Registered', 'Pre-Cleared Stems & Instrumentals', 'Bespoke Film & TV Scoring']
  },
  {
    icon: Plane,
    tag: 'AERIAL & CINEMATOGRAPHY',
    title: 'FAA Part 107 Drone Cinematography',
    description:
      'Licensed commercial aerial cinematography capturing dramatic Appalachian topography, architectural spaces, and high-production festival landscapes with Scruffy City Skies.',
    specs: ['FAA Part 107 Certified', '4K 60fps ProLog Footage', 'Smooth Gimbal Walkthroughs']
  },
  {
    icon: Camera,
    tag: 'PHOTOGRAPHY & TOUR MEDIA',
    title: 'Concert & Editorial Photography',
    description:
      'Navigating high-pressure live stage environments with zero-footprint logistics. Delivering high-impact, brand-aligned visual storytelling for artists like Little Stranger & The Movement.',
    specs: ['Zero-Footprint Stage Access', 'Overnight Asset Turnaround', 'High-Contrast Cosmic Color Grade']
  },
  {
    icon: Sliders,
    tag: 'AUDIO ENGINEERING & RESTORATION',
    title: 'Mixing, Mastering & Tape Revival',
    description:
      'Analog warmth meets surgical digital precision. Broadcast-ready mastering ($75/track), podcast noise-floor cleanup, and archival analog tape & cassette restoration.',
    specs: ['Analog & Digital Hybrid Chain', 'Cassette / Reel-to-Reel Transfer', 'Broadcast Loudness Compliance']
  },
  {
    icon: Cpu,
    tag: 'CREATIVE TECH & SOFTWARE',
    title: 'Music Tech & Modular AI Systems',
    description:
      'Engineering custom solutions for independent musicians and publishers. Creators of Sync Pilot and SyncMeta for intelligent audio metadata management and generative prototyping.',
    specs: ['Sync Pilot Architecture', 'Automated Metadata Pipelines', 'Custom Agent Systems']
  }
];

function CapabilityCard({ item, index }: { item: Capability; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const Icon = item.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`h-full ${index === 0 || index === 3 ? 'lg:col-span-6' : 'lg:col-span-4'}`}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className="glass-card relative overflow-hidden h-full p-8 md:p-10 group bg-gradient-to-b from-[#0a1224] to-[#040813] border border-white/10 hover:border-cyan-500/40 rounded-3xl"
      >
        {/* Glow effect that tracks mouse position */}
        <div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(500px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 240, 255, 0.15), transparent 45%)`,
          }}
        />

        <div className="relative z-10 flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-300/80 uppercase px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/20">
                {item.tag}
              </span>
            </div>

            <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
              {item.title}
            </h3>

            <p className="text-white/65 text-sm sm:text-base leading-relaxed font-sans mb-8">
              {item.description}
            </p>
          </div>

          <div className="pt-6 border-t border-white/10">
            <div className="flex flex-wrap gap-2 mb-4">
              {item.specs.map((spec, i) => (
                <span
                  key={i}
                  className="text-[10px] font-mono text-white/50 bg-white/5 px-2.5 py-1 rounded-md"
                >
                  ✓ {spec}
                </span>
              ))}
            </div>

            <a
              href="#inquiry"
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400 group-hover:text-white uppercase tracking-wider transition-colors pt-2"
            >
              <span>Initiate This Service</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="capabilities" className="section bg-[#020617] pt-28 pb-36 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-10 h-[1.5px] bg-cyan-400" />
              <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                Multidimensional Ecosystem
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white"
            >
              Studio Capabilities
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 1 }}
            className="max-w-md text-base text-white/60 leading-relaxed font-sans"
          >
            Blue Beat Productions combines acoustic mastery, licensed aerial cinematography, and modern engineering to build lasting artistic assets.
          </motion.p>
        </div>

        {/* 5-Card Capabilities Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {capabilities.map((item, index) => (
            <CapabilityCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
