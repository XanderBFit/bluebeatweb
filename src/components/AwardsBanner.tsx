'use client';

import { motion } from 'framer-motion';

interface DopeCredential {
  index: string;
  badgeImg: string;
  badgeAlt: string;
  backdropImg: string;
  title: string;
  source: string;
  tag: string;
  accentClass: string;
}

const credentials: DopeCredential[] = [
  {
    index: '01',
    badgeImg: '/images/badges/best-dj.webp',
    badgeAlt: 'Custom obsidian and gold DJ turntable emblem',
    backdropImg: '/images/backdrops/concert-stage-laser.webp',
    title: 'VOTED BEST DJ IN KNOXVILLE',
    source: "Blank News Knoxville's Finest 2026",
    tag: 'LIVE SETS',
    accentClass: 'bb-dope-gold',
  },
  {
    index: '02',
    badgeImg: '/images/badges/best-podcast.webp',
    badgeAlt: 'Custom obsidian studio broadcast microphone emblem',
    backdropImg: '/images/backdrops/simmer-down-broadcast.webp',
    title: 'BEST PODCAST',
    source: 'Simmer Down Central · WOZO 103.9 FM',
    tag: 'ON-AIR HOST',
    accentClass: 'bb-dope-coral',
  },
  {
    index: '03',
    badgeImg: '/images/badges/keys-virtuoso.webp',
    badgeAlt: 'Custom sculptural grand piano keys emblem',
    backdropImg: '/images/backdrops/grand-piano-keys.webp',
    title: '25+ YEARS AT THE KEYS',
    source: 'Classical Piano, Jazz & Studio Mastering',
    tag: 'PRODUCER',
    accentClass: 'bb-dope-cobalt',
  },
  {
    index: '04',
    badgeImg: '/images/badges/concert-photo.webp',
    badgeAlt: 'Custom cinema aperture lens emblem',
    backdropImg: '/images/backdrops/knoxville-sunsphere-aerial.webp',
    title: 'CONCERT PHOTO & PART 107',
    source: '311, Stick Figure, Iya Terra & Fly Scruffy City',
    tag: 'VISUALS & UAS',
    accentClass: 'bb-dope-cyan',
  },
];

export default function AwardsBanner() {
  return (
    <section
      aria-label="Core Credentials"
      className="bb-awards-compact relative z-20 border-y border-white/10 bg-[#050914] overflow-hidden"
    >
      <div className="bb-awards-glow" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-[var(--gutter)] relative z-10">
        <div className="bb-dope-grid-4">
          {credentials.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`bb-dope-card bb-dope-card-compact ${item.accentClass}`}
            >
              <div className="bb-card-backdrop" aria-hidden="true">
                <img src={item.backdropImg} alt="" className="bb-card-backdrop-img" loading="eager" />
                <div className="bb-card-backdrop-scrim" />
              </div>
              <div className="bb-dope-topline" aria-hidden="true" />
              <div className="bb-dope-orb" aria-hidden="true" />
              <span className="bb-dope-watermark bb-dope-watermark-sm" aria-hidden="true">
                {item.index}
              </span>

              <div className="bb-dope-compact-row">
                <div className="bb-emblem-frame bb-emblem-frame-compact">
                  <img
                    src={item.badgeImg}
                    alt={item.badgeAlt}
                    width={200}
                    height={200}
                    loading="eager"
                    decoding="async"
                    className="bb-emblem-img"
                  />
                </div>
                <div className="bb-dope-compact-body">
                  <span className="bb-dope-tag">{item.tag}</span>
                  <h2 className="bb-dope-title bb-dope-title-compact">{item.title}</h2>
                  <p className="bb-dope-source bb-dope-source-compact">{item.source}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
