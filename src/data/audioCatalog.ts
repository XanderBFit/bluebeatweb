export type AudioCategory = 'sync-funk' | 'solo-masters' | 'collaborations';

export interface AudioTrack {
  id: string;
  title: string;
  artists: string;
  category: AudioCategory;
  genre: string;
  bpm: string;
  key: string;
  src: string;
  rightsLabel: string;
  isOneStopAscap: boolean;
  creditRole: string;
  description: string;
  productionChops: string;
  gearUsed: string;
  useCase: string;
}

export const AUDIO_TRACKS: AudioTrack[] = [
  {
    id: 'dont-lose-your-groove',
    title: "Don't Lose Your Groove",
    artists: 'Alexander Blue',
    category: 'sync-funk',
    genre: 'Sync Funk / TV Promo Master',
    bpm: '112 BPM',
    key: 'E Minor',
    src: '/audio/dont-lose-your-groove.mp3',
    rightsLabel: 'One-Stop ASCAP Pre-Cleared',
    isOneStopAscap: true,
    creditRole: 'Composed, Produced, Mixed & Mastered',
    description:
      'Punchy live basslines, tight pocket drum grooves, and energetic brass stabs mixed for high-energy television promos.',
    productionChops:
      'Carved low-end separation between kick and sub-bass; transient-shaped drums for broadcast punch.',
    gearUsed: 'Live Bass Arrangement • Pocket Drums • Horn Stabs • Dynamic Limiting',
    useCase: 'Commercials, Sports Bumpers, Upbeat Trailers',
  },
  {
    id: 'the-get-down',
    title: 'The Get Down',
    artists: 'Alexander Blue',
    category: 'sync-funk',
    genre: 'Commercial Funk / Multitrack Mix',
    bpm: '118 BPM',
    key: 'D Minor',
    src: '/audio/the-get-down.mp3',
    rightsLabel: 'One-Stop ASCAP Pre-Cleared',
    isOneStopAscap: true,
    creditRole: 'Composed, Produced, Mixed & Mastered',
    description:
      'High-octane funk groove built for athletic campaigns, festival intros, and dynamic commercials.',
    productionChops:
      'Full multitrack mixdown balancing live drums, groove bass, and layered rhythm section for instant impact.',
    gearUsed: 'Multitrack Stem Mix • Drum Transient Punch • Broadcast Compliance • Stereo Imaging',
    useCase: 'TV Promos, Action Stings, Campaign Anthems',
  },
  {
    id: 'f-to-the-unk',
    title: 'F to the UNK',
    artists: 'Alexander Blue',
    category: 'sync-funk',
    genre: 'Electro-Funk / Groove Master',
    bpm: '114 BPM',
    key: 'F Minor',
    src: '/audio/f-to-the-unk.mp3',
    rightsLabel: 'One-Stop ASCAP Pre-Cleared',
    isOneStopAscap: true,
    creditRole: 'Composed, Produced, Mixed & Mastered',
    description:
      'Swagger-heavy funk rhythm section driven by clavinet-inspired keys, elastic sub-bass, and crisp stereo percussion.',
    productionChops:
      'Sidechain pocket sculpting and mid-side width balancing so synth brass hits cleanly without masking the groove.',
    gearUsed: 'Funk Keys • Sub-Bass Architecture • Parallel Drum Bus • -14 LUFS Master',
    useCase: 'Brand Launch Reels, Late-Night TV, Lifestyle Spots',
  },
  {
    id: 'euphoric-distraction',
    title: 'Euphoric Distraction',
    artists: 'Alexander Blue',
    category: 'solo-masters',
    genre: 'Neo-Classical / Cinematic Score',
    bpm: '94 BPM',
    key: 'G Minor',
    src: '/audio/euphoric-distraction.mp3',
    rightsLabel: 'One-Stop ASCAP Pre-Cleared',
    isOneStopAscap: true,
    creditRole: 'Composed, Performed, Mixed & Mastered',
    description:
      'Emotive piano voicings floating over atmospheric synthesizers, engineered for high-tension visual storytelling.',
    productionChops:
      'Velocity-sensitive keyboard tracking layered with ambient spatial acoustics and cinematic dynamic range.',
    gearUsed: 'Expressive Piano Scoring • Ambient Synth Textures • Lush Spatial Reverb • Film Cues',
    useCase: 'Feature Films, Documentaries, Luxury Brand Visuals',
  },
  {
    id: 'so-damn-easy',
    title: 'So Damn Easy',
    artists: 'Alexander Blue',
    category: 'solo-masters',
    genre: 'Neo-Soul / Radio Master',
    bpm: '88 BPM',
    key: 'A Major',
    src: '/audio/so-damn-easy.mp3',
    rightsLabel: 'One-Stop ASCAP Pre-Cleared',
    isOneStopAscap: true,
    creditRole: 'Composed, Produced, Mixed & Mastered',
    description:
      'Silky vintage electric keys, organic pocket rhythm, and radio-ready dynamic polish.',
    productionChops:
      'Decades of keyboard mastery tracked in the pocket; vocal pocket glued at -14 LUFS streaming standard.',
    gearUsed: 'Soulful Electric Keys • Pocket Rhythm Section • Vocal Polish • -14 LUFS Master',
    useCase: 'Streaming Series, Lifestyle Branding, Radio Release',
  },
  {
    id: 'recline-your-vibe',
    title: 'Recline Your Vibe',
    artists: 'Alexander Blue',
    category: 'solo-masters',
    genre: 'Dub Lounge / Chillhop Master',
    bpm: '92 BPM',
    key: 'C Minor',
    src: '/audio/recline-your-vibe.mp3',
    rightsLabel: 'One-Stop ASCAP Pre-Cleared',
    isOneStopAscap: true,
    creditRole: 'Composed, Produced, Mixed & Mastered',
    description:
      'Deep dub-inflected bass warmth paired with spacious Rhodes chords and hypnotic late-night groove texture.',
    productionChops:
      'Analog-style tape delay throws and wide harmonic depth engineered to hold warmth across club and headphone playback.',
    gearUsed: 'Dub Space Delays • Vintage Rhodes Voicings • Sub-Harmonic Glue • Stereo Master',
    useCase: 'Travel & Hospitality Media, Lounge Sets, Editorial Reels',
  },
  {
    id: '3am-and-barefoot',
    title: '3AM & Barefoot',
    artists: 'Alexander Blue',
    category: 'solo-masters',
    genre: 'Fragments Album / Late-Night Soul',
    bpm: '84 BPM',
    key: 'D Minor',
    src: '/audio/3am-and-barefoot.mp3',
    rightsLabel: 'One-Stop ASCAP Pre-Cleared',
    isOneStopAscap: true,
    creditRole: 'Composed, Produced, Mixed & Mastered',
    description:
      'Intimate after-hours keys and moody atmospheric percussion from the Fragments final master sessions.',
    productionChops:
      'Micro-dynamic touch on lead piano paired with restrained true-peak limiting to preserve late-night intimacy.',
    gearUsed: 'Fragments Final Master • Intimate Piano Chain • Warm Saturation • Broadcast Calibration',
    useCase: 'Indie Cinema, Narrative Podcasts, Atmospheric Brand Stories',
  },
  {
    id: 'decadence',
    title: 'Decadence',
    artists: 'Amelia Doll & Alexander Blue',
    category: 'collaborations',
    genre: 'Alt-Soul / Vocal Collaboration',
    bpm: '96 BPM',
    key: 'A Minor',
    src: '/audio/decadence.mp3',
    rightsLabel: 'Production & Mix Showcase',
    isOneStopAscap: false,
    creditRole: 'Co-Produced, Arranged, Mixed & Mastered',
    description:
      'Commanding vocal performance by Amelia Doll anchored by dark harmonic keyboards, lush bass movement, and crisp modern polish.',
    productionChops:
      'Dynamic vocal riding, silky de-essing, and custom harmonic backing tailored around a standout lead vocalist.',
    gearUsed: 'Lead Vocal Chain • Custom Keyboard Production • Stereo Width Staging • Final Master',
    useCase: 'Artist Production Portfolio, Vocal Mixing & Mastering Proof',
  },
  {
    id: 'all-worth-it',
    title: 'All Worth It',
    artists: 'Amelia Doll & Alexander Blue',
    category: 'collaborations',
    genre: 'Alt-Soul / Vocal Master',
    bpm: '100 BPM',
    key: 'E Minor',
    src: '/audio/all-worth-it.mp3',
    rightsLabel: 'Production & Mix Showcase',
    isOneStopAscap: false,
    creditRole: 'Co-Produced, Arranged, Mixed & Mastered',
    description:
      'Finished studio master pairing Amelia Doll’s powerhouse vocal delivery with warm analog low-end, layered harmonies, and widescreen dynamic polish.',
    productionChops:
      'Clean vocal pocket carving, multi-layered chorus harmonies, and -14 LUFS true-peak mastering for full dynamic impact.',
    gearUsed: 'Lead Vocal Chain • Harmonic Keys • Stereo Bus Glue • Final Master',
    useCase: 'Artist Production Portfolio, Vocal Mixing & Mastering Proof',
  },
  {
    id: 'notion',
    title: 'Notion',
    artists: 'Tess & Alexander Blue',
    category: 'collaborations',
    genre: 'Acoustic-Electronic / Live Cover Master',
    bpm: '98 BPM',
    key: 'B Minor',
    src: '/audio/notion.mp3',
    rightsLabel: 'Production & Mix Showcase',
    isOneStopAscap: false,
    creditRole: 'Arranged, Keys, Mixed & Mastered',
    description:
      'Atmospheric studio reimagining built on expressive live instrumentation, enveloping vocal space, and dynamic build.',
    productionChops:
      'Natural room depth blended with modern studio clarity so acoustic dynamics swell cleanly into the chorus.',
    gearUsed: 'Live Arrangement • Vocal Space Design • Dynamic Automation • Studio Master',
    useCase: 'Acoustic Session Engineering, Arrangement & Mix Proof',
  },
];
