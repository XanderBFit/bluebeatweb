import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import StructuredData from '@/components/StructuredData';
import { VENTURES } from '@/data/ventures';
import { SITE_URL, STUDIO_INFO, buildPageMetadata, getPageJsonLd } from '@/lib/seo';

const PAGE_TITLE = 'About Alexander Blue';
const PAGE_DESCRIPTION =
  'Alexander Blue, Knoxville music producer, concert photographer & founder of Blue Beat Productions & Airtight Audio.';

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/about',
  ogAlt: 'Alexander Blue — Blue Beat Productions Creative Portfolio',
});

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

export default function AboutPage() {
  const jsonLd = getPageJsonLd({
    path: '/about',
    name: `${PAGE_TITLE} | Blue Beat Productions`,
    description: PAGE_DESCRIPTION,
    pageType: 'AboutPage',
    breadcrumbName: 'About Alexander Blue',
    mainEntityId: `${SITE_URL}/#founder`,
  });

  return (
    <>
      <StructuredData data={jsonLd} />
      <main id="main-content" className="bb-subpage-main">
        <div className="bb-subpage-container">
          <nav aria-label="Breadcrumb" className="bb-subpage-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>About Alexander Blue</span>
          </nav>

          <header className="bb-subpage-header">
            <div className="bb-subpage-kicker-row">
              <div className="bb-faq-rule" aria-hidden="true" />
              <span className="bb-subpage-kicker">
                Knoxville, Tennessee &middot; Creative Director, Producer &amp; Builder
              </span>
            </div>
            <h1 className="bb-subpage-h1">
              Musician, Concert Photographer &amp; Creative Technologist.
            </h1>
            <p className="bb-subpage-lead">
              Alexander Blue (performing on-air as DJ Blue) founded Blue Beat Productions alongside four operating media and music-tech ventures from Knoxville, Tennessee.
            </p>
          </header>

          <section aria-labelledby="story-heading">
            <h2 id="story-heading" className="bb-subpage-h2">
              Background &amp; Multi-Disciplinary Philosophy
            </h2>
            <div className="bb-subpage-prose">
              <p>
                Founded by <strong>Alexander Blue</strong>, Blue Beat Productions operates from <strong>301 Cheshire Dr NW #110, Knoxville, TN 37919</strong> while serving touring artists, agencies, music supervisors, and remote teams worldwide.
              </p>
              <p>
                With more than 25 years of classical piano training, jazz harmonic improvisation, and live keyboard performance, Alexander Blue approaches every record from a musician&rsquo;s ear first—balancing emotional dynamics, groove pocket, vocal clarity, and broadcast-compliant translation (-14 LUFS streaming / EBU R128 TV).
              </p>
              <p>
                Behind the lens, Alexander Blue has photographed major live touring acts including <strong>311</strong>, <strong>Stick Figure</strong>, <strong>Iya Terra</strong>, <strong>Little Stranger</strong>, <strong>Matt Poynter</strong> at Salvage Station, <strong>Chalk Dinosaur</strong>, and <strong>Camp Reggae</strong>, and holds an <strong>FAA Part 107</strong> commercial drone pilot license operating through <strong>Fly Scruffy City</strong>.
              </p>
              <p>
                On the airwaves, Alexander Blue co-hosts Knoxville&rsquo;s weekly broadcast <em>Simmer Down Central</em> (heard on <strong>WOZO 103.9 FM</strong> and formerly <strong>WUTK 90.3 FM</strong>), voted <strong>Best Podcast</strong> alongside his <strong>Best DJ</strong> honor in <em>Blank News Knoxville&rsquo;s Finest 2026</em>. In parallel, he builds software, web platforms, and AI-enabled sync and catalog systems through <strong>Airtight Audio</strong>, <strong>Blue Cat Collective</strong>, and <strong>Sync Pilot</strong>.
              </p>
            </div>
          </section>

          <section aria-labelledby="ventures-heading">
            <h2 id="ventures-heading" className="bb-subpage-h2">
              Operating Ventures Founded by Alexander Blue
            </h2>
            <div className="bb-subpage-grid-2">
              {VENTURES.map((venture) => (
                <article key={venture.id} className="bb-venture-card group">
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
                    <h3 className="bb-subpage-card-title">{venture.name}</h3>
                    <p className="bb-subpage-card-body">{venture.description}</p>
                  </div>
                  <div className="pt-3 border-t border-white/10 relative z-10">
                    <a
                      href={venture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bb-venture-domain"
                    >
                      <span>{venture.domain}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="disciplines-heading">
            <h2 id="disciplines-heading" className="bb-subpage-h2">
              Core Capabilities &amp; Commercial Services
            </h2>
            <div className="bb-subpage-grid-2">
              <article className="bb-dope-card bb-dope-cyan">
                <div className="bb-card-backdrop" aria-hidden="true">
                  <img src="/images/backdrops/studio-analog-console.webp" alt="" className="bb-card-backdrop-img" loading="lazy" />
                  <div className="bb-card-backdrop-scrim" />
                </div>
                <div className="bb-dope-topline" aria-hidden="true" />
                <div className="bb-service-head relative z-10">
                  <div className="bb-custom-art-frame">
                    <img
                      src="/images/badges/studio-console.webp"
                      alt="Custom obsidian studio console graphic"
                      width={200}
                      height={200}
                      className="bb-custom-art-img"
                    />
                  </div>
                  <span className="bb-subpage-card-meta">48-Hour Turnaround &middot; $75 / Master</span>
                </div>
                <div className="relative z-10">
                  <h3 className="bb-subpage-card-title">Music Production, Mixing &amp; Mastering</h3>
                  <p className="bb-subpage-card-body">
                    Multitrack stem mixing, full arrangement production, and broadcast/streaming audio mastering ($75/track with 3 free revisions) delivered in 24-bit/96kHz and 16-bit/44.1kHz WAV.
                  </p>
                  <div className="mt-4">
                    <Link href="/#audio-proof" className="bb-faq-link">
                      Audition 10 Studio Masters &rarr;
                    </Link>
                  </div>
                </div>
              </article>

              <article className="bb-dope-card bb-dope-gold">
                <div className="bb-card-backdrop" aria-hidden="true">
                  <img src="/images/backdrops/knoxville-sunsphere-aerial.webp" alt="" className="bb-card-backdrop-img" loading="lazy" />
                  <div className="bb-card-backdrop-scrim" />
                </div>
                <div className="bb-dope-topline" aria-hidden="true" />
                <div className="bb-service-head relative z-10">
                  <div className="bb-custom-art-frame">
                    <img
                      src="/images/badges/concert-photo.webp"
                      alt="Custom obsidian cinema lens graphic"
                      width={200}
                      height={200}
                      className="bb-custom-art-img"
                    />
                  </div>
                  <span className="bb-subpage-card-meta">40-Photo Archive &middot; FAA Part 107</span>
                </div>
                <div className="relative z-10">
                  <h3 className="bb-subpage-card-title">Concert, Artist &amp; Aerial Photography</h3>
                  <p className="bb-subpage-card-body">
                    Live amphitheater and venue photography, editorial portraits, festival coverage, and licensed commercial 4K drone shoots through Fly Scruffy City.
                  </p>
                  <div className="mt-4">
                    <Link href="/photography" className="bb-faq-link">
                      Browse 40-Photo Concert Archive &rarr;
                    </Link>
                  </div>
                </div>
              </article>

              <article className="bb-dope-card bb-dope-violet">
                <div className="bb-card-backdrop" aria-hidden="true">
                  <img src="/images/backdrops/grand-piano-keys.webp" alt="" className="bb-card-backdrop-img" loading="lazy" />
                  <div className="bb-card-backdrop-scrim" />
                </div>
                <div className="bb-dope-topline" aria-hidden="true" />
                <div className="bb-service-head relative z-10">
                  <div className="bb-custom-art-frame">
                    <img
                      src="/images/badges/sync-publishing.webp"
                      alt="Custom obsidian sync rings graphic"
                      width={200}
                      height={200}
                      className="bb-custom-art-img"
                    />
                  </div>
                  <span className="bb-subpage-card-meta">ASCAP One-Stop &middot; Live Keys</span>
                </div>
                <div className="relative z-10">
                  <h3 className="bb-subpage-card-title">Sync Scoring, Publishing &amp; Session Keys</h3>
                  <p className="bb-subpage-card-body">
                    Pre-cleared film, TV, and commercial sync cues via Airtight Audio &amp; Blue Cat Collective, alongside remote 24-bit/96kHz live piano, keyboards, and Knoxville rhythm section stems.
                  </p>
                </div>
              </article>

              <article className="bb-dope-card bb-dope-cobalt">
                <div className="bb-card-backdrop" aria-hidden="true">
                  <img src="/images/backdrops/airtight-studio-backdrop.webp" alt="" className="bb-card-backdrop-img" loading="lazy" />
                  <div className="bb-card-backdrop-scrim" />
                </div>
                <div className="bb-dope-topline" aria-hidden="true" />
                <div className="bb-service-head relative z-10">
                  <div className="bb-custom-art-frame">
                    <img
                      src="/images/badges/creative-tech.webp"
                      alt="Custom obsidian neural prism graphic"
                      width={200}
                      height={200}
                      className="bb-custom-art-img"
                    />
                  </div>
                  <span className="bb-subpage-card-meta">Full-Time &middot; Contract &middot; Advisory</span>
                </div>
                <div className="relative z-10">
                  <h3 className="bb-subpage-card-title">Creative Direction &amp; Media Technology</h3>
                  <p className="bb-subpage-card-body">
                    Hands-on creative leadership, Next.js/React web architecture, and AI-powered creative workflows for agencies, record labels, media houses, and product teams.
                  </p>
                </div>
              </article>
            </div>
          </section>

          <section aria-labelledby="location-heading">
            <h2 id="location-heading" className="bb-subpage-h2">
              Studio Location &amp; Direct Contact
            </h2>
            <div className="bb-subpage-card">
              <div className="bb-subpage-prose">
                <p>
                  <strong>Address:</strong> {STUDIO_INFO.address.streetAddress}, {STUDIO_INFO.address.addressLocality}, {STUDIO_INFO.address.addressRegion} {STUDIO_INFO.address.postalCode} (Sessions by appointment; remote collaboration &amp; touring worldwide)
                </p>
                <p>
                  <strong>Direct Email:</strong>{' '}
                  <a href={`mailto:${STUDIO_INFO.email}`} className="bb-subpage-link">
                    {STUDIO_INFO.email}
                  </a>
                </p>
                <p>
                  <strong>Phone:</strong>{' '}
                  <a href="tel:+18659992449" className="bb-subpage-link">
                    {STUDIO_INFO.displayPhone}
                  </a>
                </p>
              </div>
            </div>
          </section>

          <div className="bb-subpage-cta-box">
            <div>
              <h2 className="bb-subpage-card-title">Explore The Work or Start a Conversation</h2>
              <p className="bb-subpage-card-body">
                Browse the 40-photo concert archive, audition 10 studio masters, or book a direct call with Alexander Blue.
              </p>
            </div>
            <div className="bb-subpage-btn-row">
              <Link href="/photography" className="bb-subpage-btn-secondary">
                Photography Archive
              </Link>
              <Link href="/contact" className="bb-subpage-btn-primary">
                Book Mixing, Mastering or Photo &rarr;
              </Link>
            </div>
          </div>
        </div>
      </main>
      <footer className="bb-subpage-footer">
        <div className="bb-subpage-footer-inner">
          <span>
            &copy; {new Date().getFullYear()} Blue Beat Productions &bull; 301 Cheshire Dr NW #110, Knoxville, TN 37919 &bull;{' '}
            <a href={`mailto:${STUDIO_INFO.email}`} className="bb-subpage-link">
              {STUDIO_INFO.email}
            </a>
          </span>
          <div className="bb-subpage-footer-links">
            <Link href="/">Home</Link>
            <Link href="/knoxville-mixing-mastering">Mixing &amp; Mastering</Link>
            <Link href="/knoxville-recording-studio">Recording Studio</Link>
            <Link href="/concert-artist-photography-knoxville">Concert Photo</Link>
            <Link href="/photography">Photography</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
