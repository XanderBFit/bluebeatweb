export interface VentureItem {
  id: string;
  name: string;
  domain: string;
  url: string;
  role: string;
  tagline: string;
  description: string;
  accent: 'cyan' | 'amber' | 'blue' | 'emerald';
}

export const VENTURES: VentureItem[] = [
  {
    id: 'airtight-audio',
    name: 'Airtight Audio',
    domain: 'airtightaudio.com',
    url: 'https://www.airtightaudio.com/',
    role: 'Founder · Music Tech & Sync Licensing',
    tagline: 'Sync Licensing & Audio Tech Platform',
    description:
      'Purpose-built music technology and sync licensing platform connecting broadcast-ready catalogs, clean metadata, and rapid clearance workflows for supervisors and media teams.',
    accent: 'cyan',
  },
  {
    id: 'blue-cat-collective',
    name: 'Blue Cat Collective',
    domain: 'bluecatcollective.com',
    url: 'https://bluecatcollective.com',
    role: 'Founder · Music Publishing',
    tagline: 'Independent Music Publishing',
    description:
      'Independent music publishing house administering rights, catalog registration, and commercial sync placement across original recordings and artist collaborations.',
    accent: 'blue',
  },
  {
    id: 'fly-scruffy-city',
    name: 'Fly Scruffy City',
    domain: 'flyscruffycity.com',
    url: 'https://flyscruffycity.com',
    role: 'Founder · FAA Part 107 Pilot',
    tagline: 'Commercial Aerial & Drone Media',
    description:
      'FAA Part 107 certified commercial aerial cinematography and drone media serving Knoxville real estate, live venues, brand films, and Appalachian landscape productions.',
    accent: 'emerald',
  },
  {
    id: 'simmer-down-central',
    name: 'Simmer Down Central',
    domain: 'simmerdowncentral.com',
    url: 'https://simmerdowncentral.com',
    role: 'Co-Host & Producer · Best Podcast & DJ',
    tagline: 'Award-Winning Radio & Podcast',
    description:
      "Voted Best Podcast alongside Alexander Blue's Best DJ honor in Blank News Knoxville's Finest 2026—broadcasting reggae, dub, funk, and touring artist interviews on WOZO 103.9 FM (formerly WUTK 90.3 FM).",
    accent: 'amber',
  },
];
