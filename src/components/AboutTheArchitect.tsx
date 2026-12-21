'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { VENTURES } from '@/data/ventures';

const VENTURE_ART: Record<string, string> = {
  'airtight-audio': '/images/badges/sync-publishing.webp',
  'blue-cat-collective': '/images/badges/keys-virtuoso.webp',
  'fly-scruffy-city': '/images/badges/aerial-tech.webp',
  'simmer-down-central': '/images/badges/best-podcast.webp',
};

const VENTURE_BACKDROP: Record<string, string> = {
  'airtight-audio': '/images/backdrops/airtight-studio-backdrop.webp',
  'blue-cat-collective': '/images/backdrops/grand-piano-keys.webp',
  'fly-scruffy-city': '/images/backdrops/knoxville-sunsphere-aerial.webp',
  'simmer-down-central': '/images/backdrops/simmer-down-broadcast.webp',
};

export default function AboutTheArchitect() {
  const pillars = [
    {
      art: '/images/badges/keys-virtuoso.webp',
      backdrop: '/images/backdrops/grand-piano-keys.webp',
      alt: 'Custom obsidian grand piano keys emblem',
      label: 'Classical Pianist, Producer & Mastering Engineer',
      detail:
        '25+ years at the keys. Composing, tracking, mixing, and mastering broadcast-grade records and one-stop ASCAP sync cues.',
    },
    {
      art: '/images/badges/concert-photo.webp',
      backdrop: '/images/backdrops/concert-stage-laser.webp',
      alt: 'Custom cinema aperture lens emblem',
      label: 'Touring Concert Photographer & FAA Part 107 Pilot',
      detail:
        'Live stage & artist photography for 311, Stick Figure, Iya Terra & Little Stranger alongside 4K aerials via Fly Scruffy City.',
    },
    {
      art: '/images/badges/best-podcast.webp',
      backdrop: '/images/backdrops/simmer-down-broadcast.webp',
      alt: 'Custom obsidian broadcast microphone emblem',
      label: 'Best DJ & Host of Simmer Down Central',
      detail:
        'Voted Best DJ & Best Podcast in Knoxville (Blank News 2026) on WOZO 103.9 FM (formerly WUTK 90.3 FM).',
    },
    {
      art: '/images/badges/creative-tech.webp',
      backdrop: '/images/backdrops/airtight-studio-backdrop.webp',
      alt: 'Custom obsidian neural prism emblem',
      label: 'Creative Technologist & Platform Builder',
      detail:
        'Architect behind Airtight Audio, Blue Cat Collective, Sync Pilot, and full-stack web & AI production systems.',
    },
  ];

  return (
    <section id="about" aria-labelledby="about-heading" className="bb-about-section">
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[140px] pointer-events-none" aria-hidden="true" />

      <div className="w-full max-w-[1440px] mx-auto px-[var(--gutter)] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start w-full">
          {/* Left Column: Narrative + Bold Custom Statement Banner */}
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-[1.5px] bg-cyan-400" aria-hidden="true" />
              <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                The Architect // Alexander Blue
              </span>
            </div>

            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-tight"
            >
              Where Musical Craft Meets{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
                Creative Range
              </span>
              .
            </h2>

            <div className="space-y-6 text-white/70 text-sm sm:text-base font-sans leading-relaxed">
              <p>
                Led by <strong className="text-white">Alexander Blue</strong> (on-air as{' '}
                <strong className="text-cyan-300">DJ Blue</strong>), Blue Beat Productions is a music-first Knoxville studio built by a 25-year pianist, touring concert photographer, and creative technologist.
              </p>
              <p>
                From $75 streaming &amp; broadcast masters and ASCAP one-stop sync catalogs to live amphitheater visuals and FAA Part 107 aerial shoots, every project gets executive-level creative direction and real human craft.
              </p>
            </div>

            {/* Bold Studio Statement Card (Replaces Wireframe Numbers + Sad Outline Button) */}
            <div className="bb-founder-statement">
              <div className="bb-founder-statement-top">
                <div className="bb-custom-art-frame">
                  <img
                    src="/images/badges/brand-orb.webp"
                    alt="Blue Beat Productions custom obsidian soundwave emblem"
                    width={200}
                    height={200}
                    className="bb-custom-art-img"
                  />
                </div>
                <div>
                  <p className="bb-founder-statement-kicker">25+ YEARS IN SOUND &amp; VISUALS</p>
                  <p className="bb-founder-statement-headline">
                    Real musicianship, studio precision, and original creative tech under one roof.
                  </p>
                </div>
              </div>

              <Link href="/about" className="bb-founder-bio-cta">
                <span>Full Bio &amp; Studio Story</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Studio Safe Space Banner with Custom Canva Shield */}
            <div className="bb-safespace-card">
              <div className="bb-custom-art-frame bb-custom-art-frame-sm">
                <img
                  src="/images/badges/studio-shield.webp"
                  alt="Custom obsidian studio safe space crystal shield"
                  width={200}
                  height={200}
                  className="bb-custom-art-img"
                />
              </div>
              <div className="bb-safespace-copy">
                <span className="bb-safespace-title">Knoxville Studio · 301 Cheshire Dr NW #110</span>
                <span className="bb-safespace-sub">
                  Inclusive Safe Space for Indie &amp; LGBTQ+ Creators
                </span>
              </div>
              <a href="#contact-cta" className="bb-safespace-link">
                <span>Book Knoxville Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: 4 Bespoke Artwork Discipline Cards */}
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-1 gap-4"
          >
            {pillars.map((pillar) => (
              <div key={pillar.label} className="bb-pillar-card group">
                <div className="bb-card-backdrop" aria-hidden="true">
                  <img src={pillar.backdrop} alt="" className="bb-card-backdrop-img" loading="lazy" />
                  <div className="bb-card-backdrop-scrim" />
                </div>
                <div className="bb-custom-art-frame relative z-10">
                  <img
                    src={pillar.art}
                    alt={pillar.alt}
                    width={200}
                    height={200}
                    className="bb-custom-art-img"
                  />
                </div>
                <div className="relative z-10">
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {pillar.label}
                  </h3>
                  <p className="text-sm font-sans text-white/70 leading-relaxed mt-1">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Connected Ventures Ecosystem with Custom Canva Artwork */}
        <div className="bb-ventures-wrap">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-10 h-[1.5px] bg-cyan-400" aria-hidden="true" />
                <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                  Sister Brands Built &amp; Run By Alexander Blue
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-white">
                Sync, Publishing, Aerial &amp; Radio.
              </h3>
            </div>
          </div>

          <div className="bb-ventures-grid">
            {VENTURES.map((venture) => (
              <a
                key={venture.id}
                href={venture.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bb-venture-card group"
              >
                <div className="bb-card-backdrop" aria-hidden="true">
                  <img
                    src={VENTURE_BACKDROP[venture.id] || '/images/backdrops/studio-analog-console.webp'}
                    alt=""
                    className="bb-card-backdrop-img"
                    loading="lazy"
                  />
                  <div className="bb-card-backdrop-scrim" />
                </div>
                <div className="bb-venture-top relative z-10">
                  <div className="bb-custom-art-frame bb-custom-art-frame-sm">
                    <img
                      src={VENTURE_ART[venture.id] || '/images/badges/brand-orb.webp'}
                      alt={`${venture.name} custom obsidian emblem`}
                      width={200}
                      height={200}
                      className="bb-custom-art-img"
                    />
                  </div>
                  <span className="bb-venture-role">{venture.role}</span>
                </div>
                <div className="relative z-10">
                  <h4 className="bb-venture-title group-hover:text-cyan-300 transition-colors">
                    {venture.name}
                  </h4>
                  <p className="bb-venture-desc">{venture.description}</p>
                </div>
                <div className="pt-3 border-t border-white/10 flex items-center justify-between relative z-10">
                  <span className="bb-venture-domain">
                    <span>{venture.domain}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-mono text-white/50 uppercase">Open Site</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
