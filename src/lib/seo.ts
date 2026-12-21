import type { Metadata } from 'next';
import { AUDIO_TRACKS } from '@/data/audioCatalog';
import { MUSIC_VIDEOS } from '@/data/videoCatalog';

export const SITE_URL = 'https://www.bluebeatproductions.com';
export const SITE_NAME = 'Blue Beat Productions';

export function buildPageMetadata({
  title,
  description,
  path,
  ogAlt,
}: {
  title: string;
  description: string;
  path: string;
  ogAlt: string;
}): Metadata {
  const fullUrl = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: fullUrl,
      siteName: SITE_NAME,
      locale: 'en_US',
      type: 'website',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: ogAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ['/og-image.png'],
    },
  };
}

export const STUDIO_INFO = {
  name: 'Blue Beat Productions',
  url: SITE_URL,
  email: 'blue@bluebeatproductions.com',
  telephone: '+1-865-999-2449',
  displayPhone: '(865) 999-2449',
  bookingUrl: 'https://calendar.app.google/SgTtTgjjYob5RnHUA',
  priceRange: '$$',
  address: {
    streetAddress: '301 Cheshire Dr NW #110',
    addressLocality: 'Knoxville',
    addressRegion: 'TN',
    postalCode: '37919',
    addressCountry: 'US',
  },
  geo: {
    latitude: 35.9275161,
    longitude: -84.0296178,
  },
  founder: {
    name: 'Alexander Blue',
    alternateNames: ['DJ Blue'],
    jobTitle: 'Founder, Creative Director, Music Producer & Concert Photographer',
  },
  awards: [
    "Blank News Knoxville's Finest 2026 — Best DJ in Knoxville",
    "Blank News Knoxville's Finest 2026 — Best Podcast (Simmer Down Central)",
  ],
  sameAs: [
    'https://www.airtightaudio.com/',
    'https://bluecatcollective.com',
    'https://flyscruffycity.com',
    'https://simmerdowncentral.com',
  ],
} as const;

// Simmer Down Central is a radio show + podcast (media property), not a local
// business. Model it as a series so it never competes with the studio's
// LocalBusiness entity or implies a second Business Profile at the same address.
export const SIMMER_DOWN_SERIES_ID = 'https://simmerdowncentral.com/#series';

export interface StudioFaqItem {
  question: string;
  answer: string;
}

export const STUDIO_FAQS: StudioFaqItem[] = [
  {
    question: 'How much does audio mastering cost at Blue Beat Productions?',
    answer:
      'Audio mastering is $75 per track with a 48-hour turnaround and 3 free revision passes included. Every master is calibrated to -14 LUFS for streaming platforms (Spotify, Apple Music) and EBU R128 broadcast standards, delivered as uncompressed 24-bit/96kHz and 16-bit/44.1kHz WAV files.',
  },
  {
    question: 'How fast is turnaround for multitrack mixing and mastering?',
    answer:
      'Stereo and stem mastering is delivered within 48 hours. Full multitrack stem mixing and remote for-hire session musician tracking are delivered within 48 to 72 hours.',
  },
  {
    question: 'Can I book Alexander Blue for concert, festival, artist portrait, or drone photography?',
    answer:
      'Yes. Alexander Blue shoots live touring concerts, festival credentials, and editorial artist press kits under Blue Beat Productions, and operates FAA Part 107 licensed commercial 4K drone and aerial cinematography through Fly Scruffy City (flyscruffycity.com).',
  },
  {
    question: 'Do I need to be in Knoxville, TN to work with Blue Beat Productions?',
    answer:
      'No. Knoxville and East Tennessee artists can schedule sessions by appointment at our studio (301 Cheshire Dr NW #110, Knoxville, TN 37919), while artists, labels, music supervisors, and hiring teams nationwide collaborate remotely or book Alexander Blue on tour.',
  },
  {
    question: 'How should I prepare and send stems for mixing or mastering?',
    answer:
      'Export uncompressed 24-bit WAV files at your session sample rate up to 96kHz, leaving clean headroom with no master-bus limiter for mastering. Share your Dropbox, WeTransfer, or Google Drive folder link directly in the booking form along with reference notes.',
  },
  {
    question: 'Are Blue Beat Productions sync cues pre-cleared for film, TV, and commercials?',
    answer:
      'Yes. Original solo compositions registered through Blue Beat Productions (ASCAP), Airtight Audio (airtightaudio.com), and Blue Cat Collective (bluecatcollective.com) are 100% one-stop pre-cleared for master and publishing rights with full stems and 30s/60s cutdowns. Artist collaborations are showcased for production and mixing proof and cleared on request.',
  },
  {
    question: 'Can I hire live session musicians instead of using programmed MIDI?',
    answer:
      'Yes. Alexander Blue tracks expressive live piano, electric keys, and synthesizer parts backed by 25+ years of classical and modern playing, alongside our Knoxville studio rhythm section network for live pocket drums, electric and upright bass, and guitars.',
  },
  {
    question: 'Is Alexander Blue available for Creative Director, Media Producer, or Creative Tech roles?',
    answer:
      'Yes. Alexander Blue is open to high-impact full-time roles, agency retainers, and contract consulting combining audio/visual production leadership, web engineering, and AI media workflows. Reach out directly via the contact form or book a Google Meet video call.',
  },
];

export function getHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: STUDIO_INFO.name,
        description:
          'Flagship creative portfolio and award-winning music production studio of Alexander Blue — live concert photography, multitrack mixing, $75 audio mastering, ASCAP sync scoring, and creative technology.',
        inLanguage: 'en-US',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: `${STUDIO_INFO.name} | Knoxville Mixing, Mastering & Photo`,
        description:
          'Knoxville music production, $75 audio mastering (48h), live concert photography & ASCAP sync by Alexander Blue.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        mainEntity: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en-US',
      },
      {
        '@type': ['LocalBusiness', 'Organization'],
        '@id': `${SITE_URL}/#organization`,
        additionalType: 'https://en.wikipedia.org/wiki/Recording_studio',
        name: STUDIO_INFO.name,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/icon-512.png`,
          width: 512,
          height: 512,
        },
        image: `${SITE_URL}/og-image.png`,
        description:
          "Flagship creative portfolio and Knoxville music production studio led by Alexander Blue — multitrack mixing, $75 audio mastering (48-hr turnaround), touring concert photography, FAA Part 107 aerial media (Fly Scruffy City), sync licensing (Airtight Audio), and publishing (Blue Cat Collective).",
        email: STUDIO_INFO.email,
        telephone: STUDIO_INFO.telephone,
        priceRange: STUDIO_INFO.priceRange,
        currenciesAccepted: 'USD',
        knowsLanguage: 'en-US',
        potentialAction: {
          '@type': 'ReserveAction',
          name: 'Book a 15-Minute Discovery Call',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: STUDIO_INFO.bookingUrl,
            actionPlatform: [
              'https://schema.org/DesktopWebPlatform',
              'https://schema.org/MobileWebPlatform',
            ],
          },
        },
        address: {
          '@type': 'PostalAddress',
          ...STUDIO_INFO.address,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: STUDIO_INFO.geo.latitude,
          longitude: STUDIO_INFO.geo.longitude,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: STUDIO_INFO.telephone,
          email: STUDIO_INFO.email,
          url: `${SITE_URL}/contact`,
          areaServed: 'US',
          availableLanguage: 'English',
        },
        areaServed: [
          { '@type': 'City', name: 'Knoxville' },
          { '@type': 'AdministrativeArea', name: 'East Tennessee' },
          { '@type': 'Country', name: 'United States' },
        ],
        founder: { '@id': `${SITE_URL}/#founder` },
        award: [...STUDIO_INFO.awards],
        sameAs: [...STUDIO_INFO.sameAs],
        knowsAbout: [
          'Music Production',
          'Multitrack Mixing',
          'Audio Mastering',
          'Broadcast Loudness EBU R128',
          'Concert and Live Music Photography',
          'Creative Direction',
          'FAA Part 107 Commercial Aerial Cinematography',
          'ASCAP Sync Licensing',
          'Music Publishing',
          'Session Keyboard Performance',
          'Full-Stack Web & AI Creative Workflows',
          'Radio Broadcasting',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Studio Production, Photography & Creative Services',
          itemListElement: [
            {
              '@type': 'Offer',
              url: `${SITE_URL}/knoxville-mixing-mastering`,
              price: '75.00',
              priceCurrency: 'USD',
              itemOffered: {
                '@type': 'Service',
                name: 'Audio Mastering',
                serviceType: 'Audio Mastering',
                url: `${SITE_URL}/knoxville-mixing-mastering`,
                provider: { '@id': `${SITE_URL}/#organization` },
                description:
                  'Streaming (-14 LUFS) and broadcast (EBU R128) audio mastering with 48-hour turnaround, 3 free revision passes, and 24-bit/96kHz + 16-bit/44.1kHz WAV deliverables.',
              },
            },
            {
              '@type': 'Offer',
              url: `${SITE_URL}/knoxville-mixing-mastering`,
              itemOffered: {
                '@type': 'Service',
                name: 'Precision Mixing & Production',
                serviceType: 'Multitrack Stem Mixing',
                url: `${SITE_URL}/knoxville-mixing-mastering`,
                provider: { '@id': `${SITE_URL}/#organization` },
                description:
                  'Full multitrack stem balancing, phase alignment, vocal polish, dynamic low-end glue, and 24-bit/96kHz mixdown deliverables in 48-72 hours.',
              },
            },
            {
              '@type': 'Offer',
              url: `${SITE_URL}/concert-artist-photography-knoxville`,
              itemOffered: {
                '@type': 'Service',
                name: 'Concert, Artist & Aerial Photography',
                serviceType: 'Concert Photography & Commercial Drone Media',
                url: `${SITE_URL}/concert-artist-photography-knoxville`,
                provider: { '@id': `${SITE_URL}/#organization` },
                description:
                  'Live touring concert photography, festival coverage, editorial artist portraits, and FAA Part 107 commercial aerial cinematography via Fly Scruffy City.',
              },
            },
            {
              '@type': 'Offer',
              url: `${SITE_URL}/knoxville-recording-studio`,
              itemOffered: {
                '@type': 'Service',
                name: 'Sync Licensing, Publishing & Session Keys',
                serviceType: 'Sync Music Composition & Session Musicians',
                url: `${SITE_URL}/knoxville-recording-studio`,
                provider: { '@id': `${SITE_URL}/#organization` },
                description:
                  'One-stop ASCAP pre-cleared cues via Airtight Audio & Blue Cat Collective plus 25+ years expressive live piano, keyboards, and Knoxville rhythm section stems.',
              },
            },
            {
              '@type': 'Offer',
              url: `${SITE_URL}/about`,
              itemOffered: {
                '@type': 'Service',
                name: 'Creative Direction & Creative Technology',
                serviceType: 'Creative Direction & Media Tech Consulting',
                url: `${SITE_URL}/about`,
                provider: { '@id': `${SITE_URL}/#organization` },
                description:
                  'Full-time, retainer, and contract creative direction, media production systems, and full-stack web & AI workflow engineering.',
              },
            },
          ],
        },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#founder`,
        name: STUDIO_INFO.founder.name,
        alternateName: [...STUDIO_INFO.founder.alternateNames],
        jobTitle: STUDIO_INFO.founder.jobTitle,
        url: `${SITE_URL}/about`,
        image: `${SITE_URL}/og-image.png`,
        worksFor: { '@id': `${SITE_URL}/#organization` },
        affiliation: [
          {
            '@type': 'Organization',
            '@id': 'https://www.airtightaudio.com/#organization',
            name: 'Airtight Audio',
            url: 'https://www.airtightaudio.com/',
          },
          { '@type': 'Organization', name: 'Blue Cat Collective', url: 'https://bluecatcollective.com' },
          { '@type': 'Organization', name: 'Fly Scruffy City', url: 'https://flyscruffycity.com' },
        ],
        subjectOf: { '@id': SIMMER_DOWN_SERIES_ID },
        knowsAbout: [
          'Music Production',
          'Multitrack Mixing',
          'Audio Mastering',
          'Concert Photography',
          'ASCAP Sync Licensing',
          'FAA Part 107 Drone Cinematography',
          'Creative Direction',
        ],
        homeLocation: {
          '@type': 'Place',
          name: 'Knoxville, Tennessee',
        },
        award: [...STUDIO_INFO.awards],
        sameAs: [...STUDIO_INFO.sameAs],
      },
      {
        '@type': ['RadioSeries', 'PodcastSeries'],
        '@id': SIMMER_DOWN_SERIES_ID,
        name: 'Simmer Down Central',
        url: 'https://simmerdowncentral.com',
        description:
          'Award-winning Knoxville radio show and podcast broadcasting reggae, dub, funk, and touring artist interviews on WOZO 103.9 FM and formerly WUTK 90.3 FM.',
        genre: ['Reggae', 'Dub', 'Funk', 'World Music'],
        inLanguage: 'en-US',
        actor: { '@id': `${SITE_URL}/#founder` },
        award: "Blank News Knoxville's Finest 2026 — Best Podcast",
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#audio-reel`,
        name: 'Alexander Blue — Mastered Audio Reel (10 Human Studio Tracks)',
        itemListElement: AUDIO_TRACKS.map((track, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'MusicRecording',
            name: track.title,
            genre: track.genre,
            description: `${track.bpm} · ${track.key} (${track.rightsLabel}) — ${track.description}`,
            byArtist: track.isOneStopAscap
              ? { '@id': `${SITE_URL}/#founder` }
              : { '@type': 'MusicGroup', name: track.artists },
            ...(track.isOneStopAscap
              ? {
                  recordingOf: {
                    '@type': 'MusicComposition',
                    name: track.title,
                    composer: { '@id': `${SITE_URL}/#founder` },
                  },
                }
              : {}),
            audio: {
              '@type': 'AudioObject',
              name: `${track.title} — ${track.artists}`,
              contentUrl: `${SITE_URL}${track.src}`,
              encodingFormat: 'audio/mpeg',
              description: `${track.creditRole}. ${track.description}`,
            },
          },
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#video-reel`,
        name: 'Alexander Blue — Music Videos & Visualizers',
        itemListElement: MUSIC_VIDEOS.map((video, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'VideoObject',
            name: `${video.title} — ${video.artist}`,
            description: `${video.title} (${video.format}) by ${video.artist} — Blue Beat Productions.`,
            thumbnailUrl: video.thumbnailUrl,
            embedUrl: video.embedUrl,
            url: video.watchUrl,
            creator: { '@id': `${SITE_URL}/#founder` },
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: STUDIO_FAQS.map((faq) => ({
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
}

export function getPageJsonLd({
  path,
  name,
  description,
  pageType = 'WebPage',
  breadcrumbName,
  mainEntityId,
}: {
  path: string;
  name: string;
  description: string;
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
  breadcrumbName: string;
  mainEntityId?: string;
}) {
  const fullUrl = `${SITE_URL}${path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': pageType,
        '@id': `${fullUrl}#webpage`,
        url: fullUrl,
        name,
        description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        ...(mainEntityId ? { mainEntity: { '@id': mainEntityId } } : {}),
        inLanguage: 'en-US',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${fullUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: breadcrumbName,
            item: fullUrl,
          },
        ],
      },
    ],
  };
}
