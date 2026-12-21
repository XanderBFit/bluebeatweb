import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import StructuredData from '@/components/StructuredData';
import { SITE_URL, STUDIO_INFO, buildPageMetadata, getPageJsonLd } from '@/lib/seo';

const PAGE_TITLE = 'Knoxville Mixing & $75 Audio Mastering';
const PAGE_DESCRIPTION =
  'Mixing and mastering studio in Knoxville, TN: $75 audio mastering (48h, 3 revisions, -14 LUFS) and multitrack stem mixing by Alexander Blue.';

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/knoxville-mixing-mastering',
  ogAlt: 'Blue Beat Productions — Mixing and Mastering Studio in Knoxville, TN',
});

const LOCAL_FAQS = [
  {
    question: 'What is included in the $75 audio mastering package?',
    answer:
      'Every $75 per track audio master includes 48-hour turnaround, 3 free revision passes, true-peak limiting calibrated to -14 LUFS for Spotify and Apple Music plus EBU R128 broadcast compliance, and uncompressed 24-bit/96kHz and 16-bit/44.1kHz WAV deliverables.',
  },
  {
    question: 'How fast is multitrack stem mixing in Knoxville, TN?',
    answer:
      'Full multitrack stem mixing is delivered within 48 to 72 hours. Services cover surgical EQ balancing, phase alignment across live drums and bass, vocal pocket polish, dynamic low-end glue, and radio-ready mixdown exports.',
  },
  {
    question: 'How should I export stems or pre-master mixes before booking?',
    answer:
      'Export 24-bit WAV files at your native session sample rate (up to 96kHz). Leave roughly -6 dB to -3 dB of headroom with no master-bus limiter engaged for stereo mastering, then paste your Dropbox, Google Drive, or WeTransfer link into our contact form.',
  },
  {
    question: 'Can I attend a mixing or mastering session in West Knoxville?',
    answer:
      'Yes. Local Knoxville and East Tennessee artists can book an in-person review by appointment at 301 Cheshire Dr NW #110, Knoxville, TN 37919, while independent artists and labels nationwide collaborate remotely.',
  },
];

export default function KnoxvilleMixingMasteringPage() {
  const baseJsonLd = getPageJsonLd({
    path: '/knoxville-mixing-mastering',
    name: `${PAGE_TITLE} | Blue Beat Productions`,
    description: PAGE_DESCRIPTION,
    pageType: 'WebPage',
    breadcrumbName: 'Knoxville Mixing & Mastering',
    mainEntityId: `${SITE_URL}/knoxville-mixing-mastering#service`,
  });

  const jsonLd = {
    ...baseJsonLd,
    '@graph': [
      ...baseJsonLd['@graph'],
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/knoxville-mixing-mastering#service`,
        name: 'Knoxville Mixing & $75 Audio Mastering',
        serviceType: 'Mixing and Mastering Studio',
        url: `${SITE_URL}/knoxville-mixing-mastering`,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: [
          { '@type': 'City', name: 'Knoxville' },
          { '@type': 'Place', name: 'West Knoxville' },
          { '@type': 'AdministrativeArea', name: 'East Tennessee' },
          { '@type': 'Country', name: 'United States' },
        ],
        description: PAGE_DESCRIPTION,
        offers: {
          '@type': 'Offer',
          name: 'Audio Mastering ($75/Track)',
          price: '75.00',
          priceCurrency: 'USD',
          url: `${SITE_URL}/knoxville-mixing-mastering`,
          description:
            '48-hour audio mastering with 3 free revisions, -14 LUFS & EBU R128 calibration, and 24-bit/96kHz + 16-bit/44.1kHz WAV masters.',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/knoxville-mixing-mastering#faq`,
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
            <span>Knoxville Mixing &amp; Mastering</span>
          </nav>

          <header className="bb-subpage-header">
            <div className="bb-subpage-kicker-row">
              <div className="bb-faq-rule" aria-hidden="true" />
              <span className="bb-subpage-kicker">
                301 Cheshire Dr NW #110, Knoxville, TN 37919 &middot; 48-Hour Turnaround
              </span>
            </div>
            <h1 className="bb-subpage-h1">
              Mixing &amp; Mastering Studio in Knoxville, TN ($75 Mastering).
            </h1>
            <p className="bb-subpage-lead">
              Blue Beat Productions delivers commercial-grade multitrack stem mixing and $75 audio mastering led by 25-year musician and engineer Alexander Blue—calibrated for Spotify, Apple Music, club systems, and broadcast television.
            </p>
          </header>

          <section aria-labelledby="packages-heading">
            <h2 id="packages-heading" className="bb-subpage-h2">
              $75 Audio Mastering &amp; Multitrack Stem Mixing Packages
            </h2>
            <div className="bb-subpage-grid-2">
              <article className="bb-dope-card bb-dope-cyan">
                <div className="bb-card-backdrop" aria-hidden="true">
                  <img
                    src="/images/backdrops/studio-analog-console.webp"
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
                      src="/images/badges/studio-console.webp"
                      alt="Audio mastering console graphic for Blue Beat Productions Knoxville"
                      width={200}
                      height={200}
                      className="bb-custom-art-img"
                    />
                  </div>
                  <span className="bb-subpage-card-meta">$75 / Track &middot; 48-Hour Delivery</span>
                </div>
                <div className="relative z-10">
                  <h3 className="bb-subpage-card-title">Audio Mastering ($75 Per Track)</h3>
                  <p className="bb-subpage-card-body">
                    Transparent, punchy stereo and stem mastering with 3 free revision passes included. Every track is checked across studio monitors, headphones, and real-world translation systems before delivery.
                  </p>
                  <ul className="bb-subpage-list mt-4">
                    <li>-14 LUFS streaming optimization (Spotify, Apple Music, YouTube)</li>
                    <li>EBU R128 broadcast loudness and true-peak inter-sample protection</li>
                    <li>Uncompressed 24-bit/96kHz + 16-bit/44.1kHz WAV release masters</li>
                  </ul>
                </div>
              </article>

              <article className="bb-dope-card bb-dope-cobalt">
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
                      src="/images/badges/brand-orb.webp"
                      alt="Multitrack mixing soundwave badge for Knoxville recording artists"
                      width={200}
                      height={200}
                      className="bb-custom-art-img"
                    />
                  </div>
                  <span className="bb-subpage-card-meta">Custom Quote &middot; 48–72h Delivery</span>
                </div>
                <div className="relative z-10">
                  <h3 className="bb-subpage-card-title">Multitrack Stem Mixing &amp; Production</h3>
                  <p className="bb-subpage-card-body">
                    Full multitrack stem mixing for Knoxville bands, vocalists, hip-hop artists, and sync composers—combining surgical clarity with musical groove and analog warmth.
                  </p>
                  <ul className="bb-subpage-list mt-4">
                    <li>Phase-coherent drum and bass low-end alignment</li>
                    <li>Lead and harmony vocal pocket sculpting, tuning, and automation</li>
                    <li>TV/film instrumental, a cappella, and performance pass stems included</li>
                  </ul>
                </div>
              </article>
            </div>
          </section>

          <section aria-labelledby="prep-heading">
            <h2 id="prep-heading" className="bb-subpage-h2">
              Stem Preparation &amp; West Knoxville Studio Workflow
            </h2>
            <div className="bb-subpage-card">
              <div className="bb-subpage-prose">
                <p>
                  Whether you track in our West Knoxville studio at{' '}
                  <strong>301 Cheshire Dr NW #110, Knoxville, TN 37919</strong> or send files from anywhere in the country, clean stem export ensures your mix or master hits maximum clarity on the first pass:
                </p>
                <ul className="bb-subpage-list">
                  <li>Export 24-bit WAV stems at your project&rsquo;s native sample rate (44.1kHz, 48kHz, or 96kHz)—never MP3.</li>
                  <li>For mastering, bypass master-bus limiters and clippers so your pre-master keeps -6 dB to -3 dB of peak headroom.</li>
                  <li>Include 1–2 commercial reference tracks and note BPM, key, and target release platforms in your brief.</li>
                </ul>
                <p>
                  Need live session keys or tracking time before mixing? Explore our{' '}
                  <Link href="/knoxville-recording-studio" className="bb-subpage-link">
                    West Knoxville Recording Studio &amp; Session Pianist services
                  </Link>
                  , or{' '}
                  <Link href="/#audio-proof" className="bb-subpage-link">
                    audition 10 mastered tracks in the studio console
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="local-faq-heading">
            <h2 id="local-faq-heading" className="bb-subpage-h2">
              Knoxville Mixing &amp; Mastering Questions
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
              <h2 className="bb-subpage-card-title">Ready to Send Stems for Mixing or $75 Mastering?</h2>
              <p className="bb-subpage-card-body">
                Share your Dropbox, Drive, or WeTransfer folder directly with Alexander Blue for a 48-hour master or custom mix quote.
              </p>
            </div>
            <div className="bb-subpage-btn-row">
              <a href="tel:+18659992449" className="bb-subpage-btn-secondary">
                Call (865) 999-2449
              </a>
              <Link href="/#audio-proof" className="bb-subpage-btn-secondary">
                Audition 10 Studio Masters
              </Link>
              <Link href="/contact" className="bb-subpage-btn-primary">
                Book $75 Mastering or Mix &rarr;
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
