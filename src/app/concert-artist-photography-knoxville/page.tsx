import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import StructuredData from '@/components/StructuredData';
import { SITE_URL, STUDIO_INFO, buildPageMetadata, getPageJsonLd } from '@/lib/seo';

const PAGE_TITLE = 'Concert & Artist Photographer in Knoxville, TN';
const PAGE_DESCRIPTION =
  'Concert photographer & artist press photos in Knoxville, TN by Alexander Blue: touring live music coverage, editorial portraits & FAA Part 107 drone media.';

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/concert-artist-photography-knoxville',
  ogAlt: 'Alexander Blue — Concert Photographer & Artist Press Photos in Knoxville, TN',
});

const LOCAL_FAQS = [
  {
    question: 'What live music and concert photography services do you offer in Knoxville?',
    answer:
      'Alexander Blue shoots mainstage and photo-pit concert coverage, multi-day festival credentials, backstage documentary storytelling, and editorial artist press kits across Knoxville, Asheville, Atlanta, and touring runs nationwide.',
  },
  {
    question: 'How fast are graded concert and artist press photos delivered?',
    answer:
      'Select tour and press highlights can be turned around within 24 hours for immediate social momentum, with full color-graded high-resolution galleries and web-optimized exports delivered within 48 to 72 hours.',
  },
  {
    question: 'Which artists and venues has Blue Beat Productions photographed?',
    answer:
      'Published portfolio credits include 311, Stick Figure, Iya Terra, Little Stranger, The Movement, Matt Poynter at Salvage Station, Chalk Dinosaur, Cosmic Shift, THA, and Camp Reggae—all viewable in our 40-photo archive.',
  },
  {
    question: 'Can I bundle concert or artist photography with FAA Part 107 drone video?',
    answer:
      'Yes. Through Fly Scruffy City, Alexander Blue provides FAA Part 107 licensed commercial 4K aerial photography and venue cinematography to pair with ground-level concert coverage or artist promotional campaigns.',
  },
];

export default function ConcertArtistPhotographyKnoxvillePage() {
  const baseJsonLd = getPageJsonLd({
    path: '/concert-artist-photography-knoxville',
    name: `${PAGE_TITLE} | Blue Beat Productions`,
    description: PAGE_DESCRIPTION,
    pageType: 'WebPage',
    breadcrumbName: 'Knoxville Concert & Artist Photography',
    mainEntityId: `${SITE_URL}/concert-artist-photography-knoxville#service`,
  });

  const jsonLd = {
    ...baseJsonLd,
    '@graph': [
      ...baseJsonLd['@graph'],
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/concert-artist-photography-knoxville#service`,
        name: 'Knoxville Concert Photography, Artist Press Photos & Aerial Media',
        serviceType: 'Concert Photography & Artist Press Kits',
        url: `${SITE_URL}/concert-artist-photography-knoxville`,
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
        '@id': `${SITE_URL}/concert-artist-photography-knoxville#faq`,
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
            <span>Knoxville Concert &amp; Artist Photography</span>
          </nav>

          <header className="bb-subpage-header">
            <div className="bb-subpage-kicker-row">
              <div className="bb-faq-rule" aria-hidden="true" />
              <span className="bb-subpage-kicker">
                Knoxville &amp; Touring &middot; Live Stage, Artist Press &amp; FAA Part 107 Drone
              </span>
            </div>
            <h1 className="bb-subpage-h1">
              Concert Photographer &amp; Artist Press Photos in Knoxville, TN.
            </h1>
            <p className="bb-subpage-lead">
              High-contrast live concert photography, editorial artist press kits, album cover imagery, and FAA Part 107 commercial aerials by Alexander Blue—trusted on stage with 311, Stick Figure, Iya Terra, and Little Stranger.
            </p>
          </header>

          <section aria-labelledby="photo-services-heading">
            <h2 id="photo-services-heading" className="bb-subpage-h2">
              Live Stage Coverage, Editorial Portraits &amp; Aerial Media
            </h2>
            <div className="bb-subpage-grid-2">
              <article className="bb-dope-card bb-dope-gold">
                <div className="bb-card-backdrop" aria-hidden="true">
                  <img
                    src="/images/backdrops/concert-stage-laser.webp"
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
                      src="/images/badges/concert-photo.webp"
                      alt="Concert photography cinema aperture badge for Knoxville live music shoots"
                      width={200}
                      height={200}
                      className="bb-custom-art-img"
                    />
                  </div>
                  <span className="bb-subpage-card-meta">48–72h Graded Delivery &middot; Touring &amp; Local</span>
                </div>
                <div className="relative z-10">
                  <h3 className="bb-subpage-card-title">Live Concert &amp; Festival Photography</h3>
                  <p className="bb-subpage-card-body">
                    Low-light stage precision capturing volumetric lighting rigs, crowd electricity, and raw artist performance across Knoxville venues, East Tennessee festivals, and regional amphitheater tours.
                  </p>
                  <ul className="bb-subpage-list mt-4">
                    <li>Full-resolution print-ready files + social-cropped press selects</li>
                    <li>Rapid overnight/24h rush highlights available for active tour runs</li>
                    <li>40 curated portfolio selects online featuring 311, Stick Figure &amp; Little Stranger</li>
                  </ul>
                </div>
              </article>

              <article className="bb-dope-card bb-dope-emerald">
                <div className="bb-card-backdrop" aria-hidden="true">
                  <img
                    src="/images/backdrops/knoxville-sunsphere-aerial.webp"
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
                      src="/images/badges/aerial-tech.webp"
                      alt="FAA Part 107 commercial drone and editorial press kit badge"
                      width={200}
                      height={200}
                      className="bb-custom-art-img"
                    />
                  </div>
                  <span className="bb-subpage-card-meta">Press Kits &middot; FAA Part 107 Aerials</span>
                </div>
                <div className="relative z-10">
                  <h3 className="bb-subpage-card-title">Artist Press Photos &amp; Commercial Drone</h3>
                  <p className="bb-subpage-card-body">
                    Cohesive editorial portraits for Spotify artist profiles, PR campaigns, and album covers—with optional FAA Part 107 licensed 4K aerial cinematography through sister studio Fly Scruffy City.
                  </p>
                  <ul className="bb-subpage-list mt-4">
                    <li>On-location shoots across Knoxville, West Knoxville, and the Smokies</li>
                    <li>Coordinated visual direction aligned with your single or album release</li>
                    <li>Licensed commercial aerial sweeps via flyscruffycity.com</li>
                  </ul>
                </div>
              </article>
            </div>
          </section>

          <section aria-labelledby="photo-credits-heading">
            <h2 id="photo-credits-heading" className="bb-subpage-h2">
              Credits, Archive &amp; Full-Stack Release Pairing
            </h2>
            <div className="bb-subpage-card">
              <div className="bb-subpage-prose">
                <p>
                  Blue Beat Productions operates out of{' '}
                  <strong>301 Cheshire Dr NW #110, Knoxville, TN 37919</strong>, uniting audio and visual production under one roof so artists never have to coordinate disconnected vendors before a release.
                </p>
                <p>
                  Inspect 40 full-resolution concert and artist portrait frames inside the{' '}
                  <Link href="/photography" className="bb-subpage-link">
                    Knoxville Concert Photography Archive
                  </Link>
                  , or pair your press kit shoot with our{' '}
                  <Link href="/knoxville-mixing-mastering" className="bb-subpage-link">
                    Knoxville Mixing &amp; $75 Audio Mastering packages
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="photo-faq-heading">
            <h2 id="photo-faq-heading" className="bb-subpage-h2">
              Knoxville Concert &amp; Artist Photography Questions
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
              <h2 className="bb-subpage-card-title">Commission Concert, Festival or Press Photography</h2>
              <p className="bb-subpage-card-body">
                Available across Knoxville, East Tennessee, and national tour routing—browse all 40 frames or book your shoot dates.
              </p>
            </div>
            <div className="bb-subpage-btn-row">
              <a href="tel:+18659992449" className="bb-subpage-btn-secondary">
                Call (865) 999-2449
              </a>
              <Link href="/photography" className="bb-subpage-btn-secondary">
                Browse 40-Photo Concert Archive
              </Link>
              <Link href="/contact" className="bb-subpage-btn-primary">
                Book Concert or Artist Shoot &rarr;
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
