import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page Not Found (404)',
  description:
    'The requested page could not be found on Blue Beat Productions. Return to the main studio page, contact form, sitemap, or llms.txt index.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <main id="main-content" className="bb-subpage-main">
        <div className="bb-subpage-container">
          <div className="bb-subpage-header">
            <div className="bb-subpage-kicker-row">
              <div className="bb-faq-rule" aria-hidden="true" />
              <span className="bb-subpage-kicker">HTTP 404 // Route Not Found</span>
            </div>
            <h1 className="bb-subpage-h1">
              That Track or Page Isn&rsquo;t Here.
            </h1>
            <p className="bb-subpage-lead">
              The URL you requested does not match an active page on Blue Beat Productions.
            </p>
          </div>

          <div className="bb-subpage-card">
            <p className="bb-subpage-card-body">
              Explore Knoxville&rsquo;s award-winning music production studio for multitrack mixing, $75 audio mastering (48-hour turnaround), pre-cleared ASCAP sync scoring, or session musicians using the verified links below.
            </p>
            <div className="bb-subpage-btn-row" style={{ marginTop: '1.5rem' }}>
              <Link href="/" className="bb-subpage-btn-primary">
                Return Home &rarr;
              </Link>
              <Link href="/contact" className="bb-subpage-btn-secondary">
                Send Stems / Book Now
              </Link>
              <Link href="/about" className="bb-subpage-btn-secondary">
                About Alexander Blue &amp; Studio
              </Link>
              <a href="/sitemap.xml" className="bb-subpage-btn-secondary">
                Sitemap XML
              </a>
              <a href="/llms.txt" className="bb-subpage-btn-secondary">
                AI Guide (llms.txt)
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
