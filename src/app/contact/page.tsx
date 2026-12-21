import Contact from '@/components/Contact';
import StructuredData from '@/components/StructuredData';
import { SITE_URL, buildPageMetadata, getPageJsonLd } from '@/lib/seo';

const PAGE_TITLE = 'Book Mixing, Mastering & Photography';
const PAGE_DESCRIPTION =
  'Book $75 audio mastering (48h), multitrack mixing, Knoxville concert photography, or ASCAP sync with Alexander Blue. Free consult.';

export const metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: '/contact',
  ogAlt: 'Book Blue Beat Productions — Knoxville Studio & Photography',
});

export default function ContactPage() {
  const jsonLd = getPageJsonLd({
    path: '/contact',
    name: `${PAGE_TITLE} | Blue Beat Productions`,
    description: PAGE_DESCRIPTION,
    pageType: 'ContactPage',
    breadcrumbName: 'Contact & Booking',
    mainEntityId: `${SITE_URL}/#organization`,
  });

  return (
    <>
      <StructuredData data={jsonLd} />
      <main id="main-content" className="bb-subpage-main-flush">
        <Contact isStandalonePage />
      </main>
    </>
  );
}
