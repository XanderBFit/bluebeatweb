'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

interface EngagementLane {
  id: string;
  secondaryAnchorId?: string;
  art: string;
  artAlt: string;
  backdropImg: string;
  badge: string;
  title: string;
  priceOrRate: string;
  turnaround: string;
  description: string;
  specs: string[];
  ctaText: string;
  ctaCategory: string;
  servicePageHref?: string;
  servicePageLabel?: string;
}

const lanes: EngagementLane[] = [
  {
    id: 'mastering',
    secondaryAnchorId: 'mixing',
    art: '/images/badges/studio-console.webp',
    artAlt: 'Custom obsidian mixing and mastering console graphic',
    backdropImg: '/images/backdrops/studio-analog-console.webp',
    badge: 'STUDIO PRODUCTION · MIX & MASTER',
    title: 'Music Production, Mixing & Mastering',
    priceOrRate: '$75 / Master · Custom Mix',
    turnaround: '48–72h Turnaround',
    description:
      'Commercial-grade multitrack stem mixing, full record production, and streaming/broadcast audio mastering calibrated for Spotify (-14 LUFS) and TV (EBU R128) with 3 free revisions.',
    specs: [
      'Audio mastering at $75/track (48-hr turnaround, 3 free revisions)',
      'Full multitrack stem mixing, phase alignment & vocal pocket polish',
      'True-peak limiting eliminating inter-sample distortion',
      'Lossless 24-bit/96kHz WAV + 16-bit/44.1kHz release deliverables',
    ],
    ctaText: 'Start a Music or Mastering Project',
    ctaCategory: 'Mastering ($75/Track)',
    servicePageHref: '/knoxville-mixing-mastering',
    servicePageLabel: 'Explore $75 Mastering & Mixing Packages →',
  },
  {
    id: 'photography-drone',
    art: '/images/badges/concert-photo.webp',
    artAlt: 'Custom obsidian cinema lens graphic',
    backdropImg: '/images/backdrops/concert-stage-laser.webp',
    badge: 'TOURING VISUALS · FAA PART 107',
    title: 'Concert, Artist & Aerial Photography',
    priceOrRate: 'Half-Day / Tour / Event',
    turnaround: '48–72h Graded Delivery',
    description:
      'High-impact live concert photography, festival credentials, artist press kits, and commercial FAA Part 107 aerial cinematography (in partnership with Fly Scruffy City).',
    specs: [
      'Mainstage & pit concert photography graded for press and socials',
      'Artist portraits, album artwork concepts & backstage storytelling',
      'FAA Part 107 licensed 4K drone cinematography via flyscruffycity.com',
      'Full high-resolution gallery + web-optimized social exports',
    ],
    ctaText: 'Book Photography or Aerial Shoot',
    ctaCategory: 'Concert & Artist Photography',
    servicePageHref: '/concert-artist-photography-knoxville',
    servicePageLabel: 'Explore Knoxville Concert & Press Photography →',
  },
  {
    id: 'song-composition',
    secondaryAnchorId: 'session-musicians',
    art: '/images/badges/sync-publishing.webp',
    artAlt: 'Custom obsidian sync and publishing rings graphic',
    backdropImg: '/images/backdrops/grand-piano-keys.webp',
    badge: 'ASCAP SYNC · LIVE SESSION KEYS',
    title: 'Sync Licensing, Publishing & Session Keys',
    priceOrRate: 'One-Stop Sync / Per Track',
    turnaround: 'Rapid Sync & 48h Stems',
    description:
      '100% one-stop ASCAP pre-cleared film/TV cues through Airtight Audio & Blue Cat Collective, plus live classical/modern piano, synth tracking, and Knoxville rhythm section stems.',
    specs: [
      'Pre-cleared master & publishing cues with 30s/60s broadcast cutdowns',
      'Sync catalog & rights workflow via airtightaudio.com & bluecatcollective.com',
      '25+ years of expressive live piano, electric keys & synth voicings',
      '24-bit/96kHz raw + processed stems dropped straight into your DAW',
    ],
    ctaText: 'License Sync or Hire Session Keys',
    ctaCategory: 'Sync Licensing & Session Keys',
    servicePageHref: '/knoxville-recording-studio',
    servicePageLabel: 'Explore West Knoxville Studio & Session Keys →',
  },
  {
    id: 'creative-direction',
    art: '/images/badges/creative-tech.webp',
    artAlt: 'Custom obsidian creative technology prism graphic',
    backdropImg: '/images/backdrops/aerial-night-skyline.webp',
    badge: 'FULL-TIME · CONTRACT · CONSULTING',
    title: 'Creative Direction, Media Tech & Hiring',
    priceOrRate: 'Full-Time / Retainer / Build',
    turnaround: 'Direct Executive Access',
    description:
      'Hiring a hybrid Creative Director, Media Producer, or Creative Technologist? Bring in a founder who ships production audio, visual campaigns, full-stack web apps, and AI workflows end-to-end.',
    specs: [
      'Creative direction & audio/visual production leadership for brands & labels',
      'Full-stack Next.js/React web architecture & automated media pipelines',
      'AI workflow engineering & catalog metadata tooling (Sync Pilot / Airtight)',
      'Available for full-time roles, agency retainers, and technical consulting',
    ],
    ctaText: 'Discuss a Role or Retainer',
    ctaCategory: 'Creative Direction / Hiring Inquiry',
  },
];

export default function MusicServices() {
  const handleServiceSelect = (category: string) => {
    trackEvent('service_inquiry_click', { service_category: category, location: 'capabilities' });
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('bluebeat:select-service', { detail: { serviceName: category } })
      );
      const contactSection = document.getElementById('contact-cta') || document.getElementById('inquiry');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative bg-[#040814] py-28 overflow-hidden border-t border-white/5"
    >
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" aria-hidden="true" />

      <div className="w-full max-w-[1440px] mx-auto px-[var(--gutter)] relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[2px] bg-cyan-400" aria-hidden="true" />
              <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                Work With Alexander Blue // Four Ways To Collaborate
              </span>
            </div>
            <h2
              id="capabilities-heading"
              className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white"
            >
              Hire The Whole Stack.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-white/70 leading-relaxed font-sans">
            Whether you&apos;re an artist needing a $75 master in 48 hours, a band booking tour photography, a music supervisor clearing sync, or an employer hiring a rare creative technologist—pick your lane below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {lanes.map((lane) => (
            <div
              key={lane.id}
              id={lane.id}
              className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#091124] to-[#030612] border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col justify-between group shadow-xl relative overflow-hidden"
            >
              {lane.secondaryAnchorId && <div id={lane.secondaryAnchorId} className="absolute -top-10" />}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all pointer-events-none" aria-hidden="true" />

              <div className="bb-card-backdrop" aria-hidden="true">
                <img src={lane.backdropImg} alt="" className="bb-card-backdrop-img" loading="lazy" />
                <div className="bb-card-backdrop-scrim" />
              </div>
              <div className="relative z-10">
                <div className="bb-service-head">
                  <div className="bb-custom-art-frame">
                    <img
                      src={lane.art}
                      alt={lane.artAlt}
                      width={200}
                      height={200}
                      className="bb-custom-art-img"
                    />
                  </div>
                  <div className="bb-service-meta">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-300 uppercase px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30">
                      {lane.badge}
                    </span>
                    <div className="flex items-center gap-2 text-xs font-mono text-white/70">
                      <span className="text-cyan-400 font-bold">{lane.priceOrRate}</span>
                      <span className="text-white/20">&bull;</span>
                      <span className="flex items-center gap-1 text-white/50">
                        <Clock className="w-3 h-3 text-cyan-400" aria-hidden="true" /> {lane.turnaround}
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4 group-hover:text-cyan-200 transition-colors">
                  {lane.title}
                </h3>

                <p className="text-sm text-white/70 font-sans leading-relaxed mb-6">
                  {lane.description}
                </p>

                <ul className="space-y-2.5 mb-8">
                  {lane.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80 font-sans">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-white/10 relative z-10 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => handleServiceSelect(lane.ctaCategory)}
                  className="w-full py-3.5 px-6 rounded-xl bg-white/[0.04] hover:bg-cyan-400 hover:text-black border border-white/10 hover:border-cyan-400 text-white font-semibold text-xs sm:text-sm transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer"
                >
                  <span>{lane.ctaText}</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" aria-hidden="true" />
                </button>
                {lane.servicePageHref && lane.servicePageLabel && (
                  <Link href={lane.servicePageHref} className="bb-faq-link text-center">
                    {lane.servicePageLabel}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
