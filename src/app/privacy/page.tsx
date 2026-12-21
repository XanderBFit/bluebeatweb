import Link from 'next/link';
import StructuredData from '@/components/StructuredData';
import { STUDIO_INFO, buildPageMetadata, getPageJsonLd } from '@/lib/seo';

const PAGE_TITLE = 'Privacy & Audio Confidentiality';
const PAGE_DESCRIPTION =
  'Privacy policy and unreleased stem confidentiality for mixing, mastering, and session clients at Blue Beat Productions Knoxville.';

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/privacy',
  ogAlt: 'Blue Beat Productions Privacy Policy',
});

export default function PrivacyPage() {
  const jsonLd = getPageJsonLd({
    path: '/privacy',
    name: `${PAGE_TITLE} | Blue Beat Productions`,
    description: PAGE_DESCRIPTION,
    pageType: 'WebPage',
    breadcrumbName: 'Privacy Policy',
  });

  return (
    <>
      <StructuredData data={jsonLd} />
      <main id="main-content" className="bb-subpage-main">
        <div className="bb-subpage-container">
          <nav aria-label="Breadcrumb" className="bb-subpage-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Privacy Policy</span>
          </nav>

          <header className="bb-subpage-header">
            <div className="bb-subpage-kicker-row">
              <div className="bb-faq-rule" aria-hidden="true" />
              <span className="bb-subpage-kicker">
                Effective Date: November 18, 2026 &middot; Knoxville, TN
              </span>
            </div>
            <h1 className="bb-subpage-h1">
              Privacy Policy &amp; Audio Confidentiality
            </h1>
            <p className="bb-subpage-lead">
              Your unreleased stems, demos, mix notes, and contact details are treated with strict studio discretion.
            </p>
          </header>

          <div className="bb-subpage-prose">
            <section aria-labelledby="privacy-info">
              <h2 id="privacy-info" className="bb-subpage-h2">
                1. Information You Provide
              </h2>
              <p>
                When you submit a project inquiry through our website, email{' '}
                <a href={`mailto:${STUDIO_INFO.email}`} className="bb-subpage-link">
                  {STUDIO_INFO.email}
                </a>
                , call{' '}
                <a href="tel:+18659992449" className="bb-subpage-link">
                  {STUDIO_INFO.displayPhone}
                </a>
                , or book a video discovery session via Google Calendar, we collect only the contact details and project specifications you intentionally supply—such as your name or artist name, email address, optional phone number, cloud file links to your audio stems or demos, and session notes.
              </p>
            </section>

            <section aria-labelledby="privacy-audio">
              <h2 id="privacy-audio" className="bb-subpage-h2">
                2. Strict Confidentiality of Client Stems &amp; Unreleased Audio
              </h2>
              <p>
                All multitrack stems, rough demos, mix revisions, and masters shared with <strong>{STUDIO_INFO.name}</strong> remain your intellectual property unless otherwise agreed in a bespoke composition or work-for-hire contract. We never publish, distribute, train AI models with, or share your unreleased recordings without your explicit permission.
              </p>
            </section>

            <section aria-labelledby="privacy-use">
              <h2 id="privacy-use" className="bb-subpage-h2">
                3. How Information Is Used
              </h2>
              <ul className="bb-subpage-list">
                <li>Evaluating audio files, estimating scope, and delivering mixing, mastering, sync, or session services.</li>
                <li>Communicating project milestones, revision notes, and scheduling confirmations.</li>
                <li>We never sell, rent, or broker client contact details to third-party advertisers.</li>
              </ul>
            </section>

            <section aria-labelledby="privacy-thirdparty">
              <h2 id="privacy-thirdparty" className="bb-subpage-h2">
                4. Third-Party Scheduling &amp; File Transfer Tools
              </h2>
              <p>
                Bookings made through Google Calendar or audio transfers shared through external providers (Dropbox, WeTransfer, Google Drive) are also subject to those platforms&rsquo; respective privacy policies while your files are in transit. Static pages on this website are hosted over encrypted HTTPS via Firebase Hosting.
              </p>
            </section>

            <section aria-labelledby="privacy-contact">
              <h2 id="privacy-contact" className="bb-subpage-h2">
                5. Questions or Data Removal Requests
              </h2>
              <p>
                To request deletion of project files or inquiry correspondence, contact{' '}
                <a href={`mailto:${STUDIO_INFO.email}`} className="bb-subpage-link">
                  {STUDIO_INFO.email}
                </a>{' '}
                or write to {STUDIO_INFO.name}, {STUDIO_INFO.address.streetAddress}, {STUDIO_INFO.address.addressLocality}, {STUDIO_INFO.address.addressRegion} {STUDIO_INFO.address.postalCode}.
              </p>
            </section>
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
