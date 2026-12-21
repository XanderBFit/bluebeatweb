import Link from 'next/link';
import PhotographyArchive from '@/components/PhotographyArchive';
import StructuredData from '@/components/StructuredData';
import { PHOTO_ITEMS, PHOTO_SHOOTS } from '@/data/photography';
import { SITE_URL, STUDIO_INFO, buildPageMetadata, getPageJsonLd } from '@/lib/seo';

const PAGE_TITLE = 'Knoxville Concert Photographer';
const PAGE_DESCRIPTION =
  'Knoxville concert photographer Alexander Blue: 40 live selects for 311, Stick Figure, Iya Terra, Little Stranger & Salvage Station.';

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/photography',
  ogAlt: 'Alexander Blue — Knoxville Concert & Live Music Photography Archive',
});

export default function PhotographyPage() {
  const baseJsonLd = getPageJsonLd({
    path: '/photography',
    name: `${PAGE_TITLE} | Blue Beat Productions`,
    description: PAGE_DESCRIPTION,
    pageType: 'CollectionPage',
    breadcrumbName: 'Photography Archive',
    mainEntityId: `${SITE_URL}/photography#gallery`,
  });

  const galleryJsonLd = {
    ...baseJsonLd,
    '@graph': [
      ...baseJsonLd['@graph'],
      {
        '@type': 'ImageGallery',
        '@id': `${SITE_URL}/photography#gallery`,
        name: 'Knoxville Concert & Live Music Photography Portfolio — Alexander Blue',
        description: PAGE_DESCRIPTION,
        creator: { '@id': `${SITE_URL}/#founder` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        numberOfItems: PHOTO_ITEMS.length,
        associatedMedia: PHOTO_ITEMS.map((p) => ({
          '@type': 'ImageObject',
          name: p.title,
          contentUrl: `${SITE_URL}${p.fullSrc}`,
          thumbnailUrl: `${SITE_URL}${p.thumbSrc}`,
          width: p.width,
          height: p.height,
          caption: p.caption,
          creditText: 'Alexander Blue / Blue Beat Productions',
          copyrightNotice: '© Alexander Blue / Blue Beat Productions',
          creator: { '@id': `${SITE_URL}/#founder` },
          contentLocation: {
            '@type': 'Place',
            name: p.location,
          },
        })),
      },
    ],
  };

  return (
    <>
      <StructuredData data={galleryJsonLd} />
      <main id="main-content" className="bb-subpage-main">
        <div className="bb-subpage-container-wide">
          <nav aria-label="Breadcrumb" className="bb-subpage-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Photography Archive</span>
          </nav>

          <header className="bb-subpage-header">
            <div className="bb-subpage-kicker-row">
              <div className="bb-faq-rule" aria-hidden="true" />
              <span className="bb-subpage-kicker">
                Visual Media Portfolio &middot; {PHOTO_ITEMS.length} Curated Selects &middot; {PHOTO_SHOOTS.length} Artist Shoots
              </span>
            </div>
            <h1 className="bb-subpage-h1">
              Knoxville Concert Photography, Live Stage Energy &amp; Editorial Portraits.
            </h1>
            <p className="bb-subpage-lead">
              Every frame below was photographed and graded by Alexander Blue on location—from national amphitheater runs with 311, Stick Figure, and Iya Terra to intimate green-room sets with Little Stranger, Matt Poynter at Salvage Station, Chalk Dinosaur, Cosmic Shift, THA, and Camp Reggae.
            </p>
          </header>

          <PhotographyArchive />

          <section aria-labelledby="aerial-partner-heading">
            <h2 id="aerial-partner-heading" className="bb-subpage-h2">
              Need FAA Part 107 Commercial Aerial &amp; Drone Cinematography?
            </h2>
            <div className="bb-subpage-card">
              <div className="bb-subpage-prose">
                <p>
                  In addition to ground-level concert, artist press, and live festival coverage under <strong>Blue Beat Productions</strong>, Alexander Blue operates a dedicated FAA Part 107 commercial aerial production studio at{' '}
                  <a
                    href="https://flyscruffycity.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bb-subpage-link"
                  >
                    flyscruffycity.com
                  </a>{' '}
                  for 4K drone cinematography, venue sweeps, commercial estates, and regional brand productions across East Tennessee and beyond.
                </p>
                <p>
                  All live concert and portrait selects are available for tour booking inquiries, press kit commissions, album artwork licensing, and creative direction engagements.
                </p>
              </div>
            </div>
          </section>

          <div className="bb-subpage-cta-box">
            <div>
              <h2 className="bb-subpage-card-title">Commission Concert, Artist or Tour Photography</h2>
              <p className="bb-subpage-card-body">
                Available for touring runs, festival credentials, artist press kits, and multi-disciplinary creative direction.
              </p>
            </div>
            <div className="bb-subpage-btn-row">
              <Link href="/#audio-proof" className="bb-subpage-btn-secondary">
                Listen to Studio Masters
              </Link>
              <Link href="/contact" className="bb-subpage-btn-primary">
                Book a Shoot &rarr;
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
