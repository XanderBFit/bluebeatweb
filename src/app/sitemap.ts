import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { PHOTO_ITEMS } from '@/data/photography';

export const dynamic = 'force-static';

const BUILD_DATE = new Date().toISOString().split('T')[0];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: BUILD_DATE,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [`${SITE_URL}/og-image.png`],
    },
    {
      url: `${SITE_URL}/knoxville-mixing-mastering`,
      lastModified: BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [`${SITE_URL}/og-image.png`],
    },
    {
      url: `${SITE_URL}/knoxville-recording-studio`,
      lastModified: BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [`${SITE_URL}/og-image.png`],
    },
    {
      url: `${SITE_URL}/concert-artist-photography-knoxville`,
      lastModified: BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [`${SITE_URL}/og-image.png`],
    },
    {
      url: `${SITE_URL}/photography`,
      lastModified: BUILD_DATE,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: PHOTO_ITEMS.map((photo) => `${SITE_URL}${photo.fullSrc}`),
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: BUILD_DATE,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: BUILD_DATE,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
