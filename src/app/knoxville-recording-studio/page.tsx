import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import StructuredData from '@/components/StructuredData';
import { SITE_URL, STUDIO_INFO, buildPageMetadata, getPageJsonLd } from '@/lib/seo';

const PAGE_TITLE = 'West Knoxville Recording Studio & Session Pianist';
const PAGE_DESCRIPTION =
  'Recording studio in West Knoxville (301 Cheshire Dr NW #110): live session pianist Alexander Blue, Knoxville rhythm section & ASCAP sync cues.';

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/knoxville-recording-studio',
  ogAlt: 'Blue Beat Productions — West Knoxville Recording Studio & Session Keys',
});

const LOCAL_FAQS = [
  {
    question: 'Where is Blue Beat Productions located in West Knoxville?',
    answer:
      'Blue Beat Productions operates by appointment at 301 Cheshire Dr NW #110, Knoxville, TN 37919 in West Knoxville. We serve local East Tennessee musicians in person and collaborate remotely with artists, labels, and producers nationwide.',
  },
  {
    question: 'Can I hire Alexander Blue as a live session pianist or keyboardist?',
    answer:
      'Yes. Backed by 25+ years of classical piano training, jazz harmonic improvisation, and touring keyboards, Alexander Blue tracks expressive acoustic piano, Rhodes/Wurlitzer electric keys, organ, and synthesizer layers—delivered as raw and processed 24-bit/96kHz stems.',
  },
  {
    question: 'Do you offer live drums, bass, and guitar tracking in Knoxville?',
    answer:
      'Yes. Through our Knoxville studio rhythm section network, we arrange and track live pocket drums, electric and upright bass, guitars, and horns tailored to your demo or songwriting chart.',
  },
  {
    question: 'Are your studio compositions cleared for film, TV, and commercial sync?',
    answer:
      'Yes. Original solo tracks registered via Blue Beat Productions (ASCAP), Airtight Audio, and Blue Cat Collective are 100% one-stop pre-cleared for master and publishing rights with full stems and 30s/60s broadcast cutdowns.',
  },
];

export default function KnoxvilleRecordingStudioPage() {
  const baseJsonLd = getPageJsonLd({
    path: '/knoxville-recording-studio',
    name: `${PAGE_TITLE} | Blue Beat Productions`,
    description: PAGE_DESCRIPTION,
    pageType: 'WebPage',
    breadcrumbName: 'Knoxville Recording Studio',
    mainEntityId: `${SITE_URL}/knoxville-recording-studio#service`,
  });

  const jsonLd = {
    ...baseJsonLd,
    '@graph': [
      ...baseJsonLd['@graph'],
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/knoxville-recording-studio#service`,
        name: 'West Knoxville Recording Studio, Session Pianist & Sync Composition',
        serviceType: 'Recording Studio & Session Musician Tracking',
        url: `${SITE_URL}/knoxville-recording-studio`,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: [
          { '@type': 'City', name: 'Knoxville' },
          { '@type': 'Place', name: 'West Knoxville' },
          { '@type': 'AdministrativeArea', name: 'East Tennessee' },
          { '@type': 'Country', name: 'United States' },
        ],
        description: PAGE_DESCRIPTION,
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/knoxville-recording-studio#faq`,
        mainEntity: LOCAL_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <StructuredData data={jsonLd} />
      <main id="main-content" className="bb-subpage-main">
        <div className="bb-subpage-container">
          <nav aria-label="Breadcrumb" className="bb-subpage-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>West Knoxville Recording Studio</span>
          </nav>

          <header className="bb-subpage-header">
            <div className="bb-subpage-kicker-row">
              <div className="bb-faq-rule" aria-hidden="true" />
              <span className="bb-subpage-kicker">
                West Knoxville, TN &middot; 301 Cheshire Dr NW #110 &middot; By Appointment
              </span>
            </div>
            <h1 className="bb-subpage-h1">
              West Knoxville Recording Studio, Session Pianist &amp; Sync Scoring.
            </h1>
            <p className="bb-subpage-lead">
              An inclusive, musician-first recording studio in West Knoxville founded by 25-year pianist and producer Alexander Blue—built for real human performances, arrangement depth, and one-stop ASCAP sync readiness.
            </p>
          </header>

          <section aria-labelledby="studio-disciplines-heading">
            <h2 id="studio-disciplines-heading" className="bb-subpage-h2">
              Studio Tracking, Session Keys &amp; Sync Capabilities
            </h2>
            <div className="bb-subpage-grid-2">
              <article className="bb-dope-card bb-dope-violet">
                <div className="bb-card-backdrop" aria-hidden="true">
                  <img
                    src="/images/backdrops/grand-piano-keys.webp"
                    alt=""
                    className="bb-card-backdrop-img"
                    loading="lazy"
                  />
                  <div className="bb-card-backdrop-scrim" />
                </div>
                <div className="bb-dope-topline" aria-hidden="true" />
                <div className="bb-service-head relative z-10">
                  <div className="bb-custom-art-frame">
                    <img
                      src="/images/badges/keys-virtuoso.webp"
                      alt="Session pianist grand piano keys emblem for Knoxville studio tracking"
                      width={200}
                      height={200}
                      className="bb-custom-art-img"
                    />
                  </div>
                  <span className="bb-subpage-card-meta">25+ Years Keys &middot; 48h Remote Stems</span>
                </div>
                <div className="relative z-10">
                  <h3 className="bb-subpage-card-title">Live Session Pianist &amp; Keyboardist</h3>
                  <p className="bb-subpage-card-body">
                    Replace lifeless programmed MIDI with expressive human touch. Alexander Blue records classical piano, jazz voicings, funk clavinet, neo-soul electric keys, and analog synth textures tailored to your record.
                  </p>
                  <ul className="bb-subpage-list mt-4">
                    <li>24-bit/96kHz raw DI + processed stereo stems ready for your DAW</li>
                    <li>In-person West Knoxville tracking or 48-hour remote stem delivery</li>
                    <li>Knoxville live rhythm section available for drums, bass, and guitar</li>
                  </ul>
                </div>
              </article>

              <article className="bb-dope-card bb-dope-cyan">
                <div className="bb-card-backdrop" aria-hidden="true">
                  <img
                    src="/images/backdrops/airtight-studio-backdrop.webp"
                    alt=""
                    className="bb-card-backdrop-img"
                    loading="lazy"
                  />
                  <div className="bb-card-backdrop-scrim" />
                </div>
                <div className="bb-dope-topline" aria-hidden="true" />
                <div className="bb-service-head relative z-10">
                  <div className="bb-custom-art-frame">
                    <img
                      src="/images/badges/sync-publishing.webp"
                      alt="ASCAP one-stop sync licensing and music publishing emblem"
                      width={200}
                      height={200}
                      className="bb-custom-art-img"
                    />
                  </div>
                  <span className="bb-subpage-card-meta">ASCAP One-Stop &middot; Film &amp; TV</span>
                </div>
                <div className="relative z-10">
                  <h3 className="bb-subpage-card-title">Full Record Production &amp; ASCAP Sync</h3>
                  <p className="bb-subpage-card-body">
                    From songwriting arrangement and vocal tracking to custom broadcast cues registered through Airtight Audio and Blue Cat Collective, every production is built with commercial clearance in mind.
                  </p>
                  <ul className="bb-subpage-list mt-4">
                    <li>One-stop pre-cleared solo sync catalog with 30s/60s cutdowns</li>
                    <li>Broadcast-compliant EBU R128 loudness and full stem trees</li>
                    <li>Seamless handoff into our Knoxville mixing and $75 mastering pipeline</li>
                  </ul>
                </div>
              </article>
            </div>
          </section>

          <section aria-labelledby="studio-space-heading">
            <h2 id="studio-space-heading" className="bb-subpage-h2">
              An Inclusive Safe Space in West Knoxville
            </h2>
            <div className="bb-subpage-card">
              <div className="bb-subpage-prose">
                <p>
                  Located at <strong>301 Cheshire Dr NW #110, Knoxville, TN 37919</strong>, Blue Beat Productions is an inclusive, welcoming creative studio for independent musicians, touring bands, and LGBTQ+ creators across East Tennessee.
                </p>
                <p>
                  Whether you are stepping into the studio to track vocals and live piano, finalizing a release for Spotify, or commissioning custom sync music for a film or commercial campaign, every session runs directly with founder Alexander Blue—voted Best DJ in Knoxville in <em>Blank News Knoxville&rsquo;s Finest 2026</em>.
                </p>
                <p>
                  Already have tracked stems ready for polish? Review our{' '}
                  <Link href="/knoxville-mixing-mastering" className="bb-subpage-link">
                    Knoxville Mixing &amp; $75 Audio Mastering packages
                  </Link>
                  , or browse{' '}
                  <Link href="/concert-artist-photography-knoxville" className="bb-subpage-link">
                    Knoxville Concert &amp; Artist Press Photography
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="studio-faq-heading">
            <h2 id="studio-faq-heading" className="bb-subpage-h2">
              West Knoxville Studio &amp; Session Questions
            </h2>
            <div className="bb-faq-list">
              {LOCAL_FAQS.map((faq, index) => (
                <details key={faq.question} className="bb-faq-item" open={index === 0}>
                  <summary className="bb-faq-summary">
                    <span>{faq.question}</span>
                    <ChevronDown className="bb-faq-chevron" aria-hidden="true" />
                  </summary>
                  <div className="bb-faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>

          <div className="bb-subpage-cta-box">
            <div>
              <h2 className="bb-subpage-card-title">Schedule a West Knoxville Studio Session or Hire Keys</h2>
              <p className="bb-subpage-card-body">
                Book an appointment at 301 Cheshire Dr NW #110 or send your demo for remote session tracking.
              </p>
            </div>
            <div className="bb-subpage-btn-row">
              <a href="tel:+18659992449" className="bb-subpage-btn-secondary">
                Call (865) 999-2449
              </a>
              <Link href="/knoxville-mixing-mastering" className="bb-subpage-btn-secondary">
                Explore $75 Mastering &amp; Mixing
              </Link>
              <Link href="/contact" className="bb-subpage-btn-primary">
                Book Studio Session or Keys &rarr;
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
