'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Camera, Maximize2, X, Sparkles, Film, Disc } from 'lucide-react';

interface WorkItem {
  id: string;
  title: string;
  category: string;
  tag: 'tour' | 'aerial' | 'editorial';
  img: string;
  size: 'large' | 'medium' | 'small';
  description: string;
  location: string;
}

const works: WorkItem[] = [
  {
    id: 'ls-movement',
    title: 'Little Stranger & The Movement Jam',
    category: 'Live Tour Performance',
    tag: 'tour',
    img: '/images/Little Stranger & The Movement Jam.jpg',
    size: 'large',
    description: 'Electric festival jam session capturing high-velocity stage chemistry and energetic crowd connection.',
    location: 'Mainstage Festival Tour'
  },
  {
    id: 'stick-guest',
    title: 'Stick & Guest Vocalist',
    category: 'Stage Access & BTS',
    tag: 'tour',
    img: '/images/Stick and Guest Vocalist.jpg',
    size: 'medium',
    description: 'Exclusive on-stage perspective during live breakdown with custom lighting setup.',
    location: 'Concert Series'
  },
  {
    id: 'matt-poynter',
    title: 'Matt Poynter 3',
    category: 'Editorial Artist Portrait',
    tag: 'editorial',
    img: '/images/Matt Poynter 3.jpg',
    size: 'medium',
    description: 'Moody, high-contrast black-and-white editorial portrait utilizing sculpted shadow and directional rim lighting.',
    location: 'Studio Session'
  },
  {
    id: 'ls-bts',
    title: 'Little Stranger: Green Room Focus',
    category: 'Behind the Scenes',
    tag: 'tour',
    img: '/images/Little Stranger 1.jpg',
    size: 'small',
    description: 'Unfiltered pre-show green room moment focusing on artist preparation and quiet anticipation.',
    location: 'Backstage Tour Access'
  },
  {
    id: 'festival-horizon',
    title: 'Festival Horizon',
    category: 'Aerial & Stage Production',
    tag: 'aerial',
    img: '/images/hero.png',
    size: 'large',
    description: 'Epic panoramic stage illumination and atmospheric haze captured under full festival production rig.',
    location: 'Amphitheater Main Stage'
  },
  {
    id: 'mainstage-riot',
    title: 'Sonic Wave & Light Rig',
    category: 'Live Lighting & Media',
    tag: 'tour',
    img: '/images/p1.png',
    size: 'small',
    description: 'Intense strobe and LED beam dynamics framing the artist amidst peak audio drop.',
    location: 'Live Concert'
  },
  {
    id: 'mixing-obsidian',
    title: 'Studio Obsidian Sessions',
    category: 'Audio Engineering & Production',
    tag: 'editorial',
    img: '/images/p3.png',
    size: 'medium',
    description: 'Late-night console tracking, analog outboard processing, and audio tape calibration.',
    location: 'Blue Beat Studio'
  },
  {
    id: 'aerial-knoxville',
    title: 'Scruffy City Skies Cinematic',
    category: 'FAA Part 107 Aerial Landscape',
    tag: 'aerial',
    img: '/images/bts.png',
    size: 'small',
    description: 'FAA Part 107 licensed 4K commercial drone sweep across dramatic regional landscape and ridges.',
    location: 'Knoxville & Smoky Foothills'
  }
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'tour' | 'aerial' | 'editorial'>('all');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);

  const filteredWorks = works.filter((w) => {
    if (activeFilter === 'all') return true;
    return w.tag === activeFilter;
  });

  return (
    <section id="portfolio" className="section bg-[#070b14] relative z-10 border-t border-white/5">
      <div className="max-w-[1440px] mx-auto">
        {/* Header & Filter Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-10 h-[1.5px] bg-cyan-400" />
              <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                Visual Media Showcase
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white"
            >
              Selected Visuals
            </motion.h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Works' },
              { id: 'tour', label: 'Concert & Tour' },
              { id: 'aerial', label: 'Aerial & Drone' },
              { id: 'editorial', label: 'Editorial & Studio' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-medium transition-all ${
                  activeFilter === tab.id
                    ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/20 font-bold'
                    : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Image Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <AnimatePresence>
            {filteredWorks.map((work) => {
              const colSpan =
                work.size === 'large'
                  ? 'md:col-span-8 h-[520px]'
                  : work.size === 'medium'
                  ? 'md:col-span-6 h-[420px]'
                  : 'md:col-span-4 h-[420px]';

              return (
                <motion.div
                  layout
                  key={work.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  onClick={() => setSelectedWork(work)}
                  className={`group relative overflow-hidden rounded-3xl bg-[#0e1628] border border-white/5 hover:border-cyan-500/40 cursor-pointer ${colSpan}`}
                >
                  <img
                    src={work.img}
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-100"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 p-8 flex flex-col justify-end">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-300 uppercase">
                        {work.category}
                      </span>
                      <span className="p-2 rounded-full bg-white/10 backdrop-blur-md text-white">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-1">
                      {work.title}
                    </h3>
                    <p className="text-xs text-white/60 font-sans line-clamp-2">
                      {work.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedWork(null)}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 md:p-10"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-[#0a101f] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedWork(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex-1 overflow-hidden bg-black flex items-center justify-center min-h-[350px]">
                <img
                  src={selectedWork.img}
                  alt={selectedWork.title}
                  className="max-h-[60vh] w-auto object-contain mx-auto"
                />
              </div>

              <div className="p-8 bg-[#070b14] border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
                      {selectedWork.category}
                    </span>
                    <span className="text-xs text-white/40 font-mono">• {selectedWork.location}</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
                    {selectedWork.title}
                  </h3>
                  <p className="text-sm text-white/60 font-sans mt-2 max-w-2xl leading-relaxed">
                    {selectedWork.description}
                  </p>
                </div>

                <a
                  href="#inquiry"
                  onClick={() => setSelectedWork(null)}
                  className="btn-primary py-3 px-6 text-xs whitespace-nowrap bg-cyan-400 text-black font-bold"
                >
                  Commission Shoot
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
