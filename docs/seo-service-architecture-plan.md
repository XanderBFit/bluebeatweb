# Blue Beat Productions — Service Architecture & Content Blueprint (Phase 5)

**Canonical Business Entity:** Blue Beat Productions (`https://www.bluebeatproductions.com/`)  
**Founder / Creative Director:** Alexander Blue  
**Studio Address:** 301 Cheshire Dr NW #110, Knoxville, TN 37919  
**Contact:** `blue@bluebeatproductions.com` · `(865) 999-2449`  

---

## 1. Strategic Architecture Principles

1. **Preserve Existing Equity:** Do not replace or break the existing live URLs (`/knoxville-mixing-mastering`, `/knoxville-recording-studio`, `/concert-artist-photography-knoxville`, `/photography`). Evolve them into cornerstone pages inside the broader 10-service architecture.
2. **Zero Keyword Cannibalization:** Each of the 10 service pages owns a distinct buyer intent, deliverable set, and proof portfolio. Cross-links connect adjacent services without duplicating copy.
3. **Verified Claims & Pricing Only:** Only advertise verified pricing (`$75/track` for audio mastering with 48-hour turnaround and 3 free revisions) and custom quotes for scoped production, mixing, recording, sync, sound design, photography, and aerial projects. Never fabricate reviews, client testimonials, or external awards.
4. **Static-Export & Agent-Ready Parity:** Every new service route added in `src/app/` must also be registered in `scripts/prepare-hosting.mjs` (`HTML_FILES`, `MARKDOWN_PAGES`, RSC `__PAGE__.txt` copy), `functions/index.js` (`ROUTE_MAP`), `src/app/sitemap.ts`, and `scripts/test-agent-readiness.mjs`.

---

## 2. Priority Tier 1 — Core Audio & Production Services (First 6)

### 1. Music Production
- **Target URL:** `/services/music-production` (or `/knoxville-music-production` with `/services` hub)
- **Primary Intent:** Full-cycle record production from raw demo or songwriting chart to release-ready master (local Knoxville + remote).
- **Anti-Cannibalization Angle:** Focuses on end-to-end creative direction, arrangement architecture, instrument layering, and producer-led finishing—distinct from *Mixing & Mastering* (post-tracking polish) and *Recording Services* (studio tracking & live session musicians).
- **Required Content & Deliverables:**
  - Pre-production arrangement & tempo/key mapping
  - Live keyboard/piano & synth production (25+ years experience) + optional rhythm section coordination
  - Vocal production, harmony arrangement, and handoff into mixing & mastering
  - Deliverables: Full stereo master + instrumental + TV/performance stems (24-bit/96kHz WAV)
- **Verified Pricing:** Custom project scope (or bundle with `$75/track` mastering).
- **Proof Assets:** *Decadence* and *All Worth It* (Amelia Doll & Alexander Blue), *Notion* (Tess & Alexander Blue) from `AUDIO_TRACKS`.
- **Schema Blueprint:** `WebPage` + `BreadcrumbList` (`Home` → `Services` → `Music Production`) + `Service` (`provider: #organization`) + `FAQPage`.
- **Internal Links:** `/knoxville-mixing-mastering`, `/knoxville-recording-studio`, `/services/custom-music-production`, `/contact`.
- **CTAs:** "Start a Music Production Project" (`/contact` pre-selecting `Mixing & Production`), "Book 15-Min Discovery Call", `tel:+18659992449`.

### 2. Mixing and Mastering *(Existing Live Page — Evolve In Place)*
- **Target URL:** `/knoxville-mixing-mastering` (preserve existing URL & `/music` 301 redirect)
- **Primary Intent:** High-intent transactional queries for Knoxville mixing/mastering and `$75` online audio mastering.
- **Anti-Cannibalization Angle:** Strictly post-production engineering: phase alignment, surgical EQ, vocal pocket sculpting, `-14 LUFS` streaming calibration, and `EBU R128` broadcast loudness.
- **Required Content & Deliverables:**
  - `$75/track` Audio Mastering (48-hour turnaround, 3 free revision passes, 24-bit/96kHz + 16-bit/44.1kHz WAV)
  - Multitrack Stem Mixing (48–72 hour turnaround, instrumental/a cappella/performance stems)
  - Stem preparation & headroom (`-6 dB` to `-3 dB`) checklist
- **Verified Pricing:** `$75 / Track` mastering; custom quote for multitrack mixing.
- **Proof Assets:** Embedded link/audition callout to the 10-track mastered reel (`/#audio-proof`), highlighting *So Damn Easy* (`-14 LUFS` master) and *The Get Down* (multitrack mix).
- **Schema Blueprint:** `WebPage` + `BreadcrumbList` + `Service` with `Offer` (`75.00 USD`) + `FAQPage`.
- **Internal Links:** `/knoxville-recording-studio`, `/services/music-production`, `/#audio-proof`, `/contact`.
- **CTAs:** "Book $75 Mastering or Mix" (`/contact`), `tel:+18659992449`.

### 3. Custom Music Production
- **Target URL:** `/services/custom-music-production`
- **Primary Intent:** Brands, agencies, podcasts, and creators commissioning bespoke, original music built around a specific brief, campaign, or sonic identity.
- **Anti-Cannibalization Angle:** Tailored for commercial/brand/creator briefs (sonic logos, podcast themes, campaign beds, bespoke artist sound design)—distinct from *Music Production* (artist singles/EPs/albums) and *Sync Licensing* (pre-cleared catalog tracks).
- **Required Content & Deliverables:**
  - Brief intake → moodboard/BPM/key alignment → custom demo pass → final mix & broadcast-ready master
  - Deliverables: Full cue + `30s` and `60s` cutdowns + stem trees (`EBU R128` & `-14 LUFS`)
  - Clear ownership/work-for-hire or ASCAP licensing terms defined upfront
- **Verified Pricing:** Custom quote based on usage scope, track length, and stem deliverables.
- **Proof Assets:** *Don't Lose Your Groove* (TV promo master), *Euphoric Distraction* (neo-classical cinematic score), *Simmer Down Central* broadcast audio context.
- **Schema Blueprint:** `WebPage` + `BreadcrumbList` + `Service` + `FAQPage`.
- **Internal Links:** `/services/music-composition`, `/services/sync-licensing`, `/services/sound-design`, `/contact`.
- **CTAs:** "Submit a Custom Music Brief", "Book Video Consult".

### 4. Recording Services *(Existing Live Page — Evolve In Place)*
- **Target URL:** `/knoxville-recording-studio` (preserve existing URL)
- **Primary Intent:** Local Knoxville recording studio sessions (`301 Cheshire Dr NW #110`) + remote live session pianist/keyboardist & Knoxville rhythm section tracking.
- **Anti-Cannibalization Angle:** Focuses on capturing live human performances—vocals, acoustic/electric keys (25+ years experience), and Knoxville rhythm section tracking (drums, bass, guitar)—not post-production mixing.
- **Required Content & Deliverables:**
  - By-appointment West Knoxville tracking sessions (`301 Cheshire Dr NW #110, Knoxville, TN 37919`)
  - Remote live session pianist & synth tracking (48-hour delivery, raw DI + processed 24-bit/96kHz WAV stems)
  - Knoxville live rhythm section coordination (pocket drums, electric/upright bass, guitars)
  - Inclusive, welcoming studio environment
- **Verified Pricing:** Custom session / per-track quote.
- **Proof Assets:** *Euphoric Distraction*, *So Damn Easy*, *3AM & Barefoot* (live piano/electric keys showcase).
- **Schema Blueprint:** `WebPage` + `BreadcrumbList` + `Service` + `FAQPage`.
- **Internal Links:** `/knoxville-mixing-mastering`, `/services/music-production`, `/concert-artist-photography-knoxville`, `/contact`.
- **CTAs:** "Book Studio Session or Keys", `tel:+18659992449`.

### 5. Custom Beats
- **Target URL:** `/services/custom-beats`
- **Primary Intent:** Vocalists, hip-hop/R&B/alt-soul/pop artists seeking exclusive, human-played custom instrumentals instead of generic recycled lease beats.
- **Anti-Cannibalization Angle:** Targets songwriters and vocalists who need original, non-generic instrumental beds built around their vocal pocket, BPM, and key—with live keys, sub-bass architecture, and tracked stems ready for vocal recording.
- **Required Content & Deliverables:**
  - 100% original beat creation (no recycled public YouTube type-beat leases)
  - Real Rhodes, clavinet, piano, and analog synth textures paired with punchy drum programming/live drums
  - Deliverables: Untracked 2-track reference + full tracked-out 24-bit WAV multitrack stems + optional vocal tracking/mixing add-on
- **Verified Pricing:** Custom quote (exclusive or custom-tailored instrumental builds; optional `$75/track` final mastering once vocals are tracked).
- **Proof Assets:** *F to the UNK* (114 BPM F Minor), *Recline Your Vibe* (92 BPM C Minor), *All Worth It* (100 BPM E Minor).
- **Schema Blueprint:** `WebPage` + `BreadcrumbList` + `Service` + `FAQPage`.
- **Internal Links:** `/knoxville-mixing-mastering`, `/knoxville-recording-studio`, `/services/music-production`, `/contact`.
- **CTAs:** "Commission a Custom Beat", "Audition Studio Grooves" (`/#audio-proof`).

### 6. Music Composition
- **Target URL:** `/services/music-composition`
- **Primary Intent:** Film directors, documentary producers, indie game studios, and artists needing original thematic scoring, harmonic arrangement, and classical/modern piano composition.
- **Anti-Cannibalization Angle:** Emphasizes melodic & harmonic writing, leitmotif scoring to picture/narrative, and classical/jazz keyboard craft (25+ years experience)—distinct from *Custom Beats* (groove-first vocal beds) and *Sound Design* (non-musical SFX/foley/audio environments).
- **Required Content & Deliverables:**
  - Original thematic scoring to picture or creative brief
  - Neo-classical piano, orchestral synth textures, and harmonic arrangement
  - Deliverables: Full score master, split stems (melody, harmony, rhythm, ambience), and broadcast-compliant `EBU R128` mixes
- **Verified Pricing:** Custom quote per cue/minute/project scope.
- **Proof Assets:** *Euphoric Distraction* (Neo-Classical / Cinematic Score), *3AM & Barefoot* (intimate piano composition).
- **Schema Blueprint:** `WebPage` + `BreadcrumbList` + `Service` + `FAQPage`.
- **Internal Links:** `/services/sync-licensing`, `/services/custom-music-production`, `/knoxville-recording-studio`, `/contact`.
- **CTAs:** "Discuss a Scoring Commission", "Book Video Call".

---

## 3. Priority Tier 2 — Licensing, Sound Design & Visual Media (Next 4)

### 7. Sync Licensing
- **Target URL:** `/services/sync-licensing`
- **Primary Intent:** Music supervisors, ad agencies, TV/film editors, and content producers searching for fast, one-stop ASCAP pre-cleared music.
- **Anti-Cannibalization Angle:** Dedicated to licensing existing one-stop pre-cleared tracks and rapid clearance workflows (coordinating with **Airtight Audio** `airtightaudio.com` and **Blue Cat Collective** `bluecatcollective.com`), distinct from custom composition.
- **Required Content & Deliverables:**
  - Clear explanation of One-Stop Pre-Cleared rights (master + ASCAP publishing cleared in one place) vs. artist collaborations (cleared on request)
  - Direct playable showcase of the 7 one-stop ASCAP tracks from `AUDIO_TRACKS` with BPM, key, genre, and use-case tags
  - Deliverables: Broadcast WAVs, `30s`/`60s` cutdowns, instrumental/alt mixes, and clean cue-sheet metadata
- **Verified Pricing:** Custom licensing quote based on media type, territory, and term.
- **Proof Assets:** All 7 `isOneStopAscap: true` tracks in `AUDIO_TRACKS` + outbound links to `airtightaudio.com` and `bluecatcollective.com`.
- **Schema Blueprint:** `WebPage` + `BreadcrumbList` + `Service` + `ItemList` (sync tracks) + `FAQPage`.
- **Internal Links:** `/services/music-composition`, `/services/custom-music-production`, `/about`, `/contact`.

### 8. Sound Design
- **Target URL:** `/services/sound-design`
- **Primary Intent:** Film/video editors, brand agencies, podcasters, and interactive/web builders needing custom sonic textures, transitions, risers, audio branding, and broadcast polish.
- **Anti-Cannibalization Angle:** Focuses on non-melodic/hybrid sonic texture creation, spatial audio environments, podcast/broadcast packaging, and audio cleanup—distinct from *Music Composition* and *Mixing & Mastering*.
- **Required Content & Deliverables:**
  - Sonic branding stings, UI/brand audio cues, atmospheric beds, and spatial texture layering
  - Podcast/broadcast audio engineering & loudness compliance (`EBU R128`)
  - Deliverables: Isolated SFX/stem assets + mastered stereo/broadcast deliverables
- **Verified Pricing:** Custom project quote.
- **Proof Assets:** Spatial delay/synth texture work in *Recline Your Vibe* and *Euphoric Distraction*, plus broadcast production context from *Simmer Down Central*.
- **Schema Blueprint:** `WebPage` + `BreadcrumbList` + `Service` + `FAQPage`.
- **Internal Links:** `/services/custom-music-production`, `/services/music-composition`, `/knoxville-mixing-mastering`, `/contact`.

### 9. Photography *(Existing Live Pages — Evolve In Place)*
- **Target URL:** `/concert-artist-photography-knoxville` (service page) + `/photography` (40-photo curated archive)
- **Primary Intent:** Bands, touring managers, venues, festivals, and artists in Knoxville/East Tennessee/touring seeking live concert photography and editorial artist press kits.
- **Anti-Cannibalization Angle:** Ground-level live concert, festival, backstage, and editorial artist portrait photography.
- **Required Content & Deliverables:**
  - Mainstage/pit concert coverage, festival credentials, and editorial artist press kits
  - 24-hour rush tour highlights + 48–72 hour full color-graded gallery
  - Deliverables: Print-ready high-resolution files + social-cropped exports
- **Verified Pricing:** Custom quote (half-day / tour / event scope).
- **Proof Assets:** 40 curated selects at `/photography` (311, Stick Figure, Iya Terra, Little Stranger, Matt Poynter at Salvage Station, Chalk Dinosaur, Cosmic Shift, THA, Camp Reggae).
- **Schema Blueprint:** `Service` + `BreadcrumbList` + `FAQPage` on `/concert-artist-photography-knoxville`; `CollectionPage` + `ImageGallery` on `/photography`.
- **Internal Links:** `/photography`, `/services/drone-photography`, `/knoxville-mixing-mastering`, `/contact`.

### 10. Drone Photography
- **Target URL:** `/services/drone-photography`
- **Primary Intent:** Venues, festivals, real estate/estates, artists, and regional commercial brands seeking FAA Part 107 licensed aerial photography and 4K drone cinematography in Knoxville & East Tennessee.
- **Anti-Cannibalization Angle:** Dedicated to commercial aerial photography & 4K UAS video bundled with Blue Beat Productions shoots or routed directly to sister studio **Fly Scruffy City** (`https://flyscruffycity.com`), avoiding keyword collision with ground concert photography.
- **Required Content & Deliverables:**
  - FAA Part 107 licensed commercial UAS operations by Alexander Blue
  - 4K aerial venue sweeps, outdoor festival/amphitheater coverage, Appalachian landscape reels, and commercial property showcases
  - Coordinated audio + ground photo + aerial media packaging under one production team
- **Verified Pricing:** Custom flight/production quote.
- **Proof Assets:** Aerial photography/cinematography context via Fly Scruffy City (`https://flyscruffycity.com`) + Knoxville festival/concert bundle examples.
- **Schema Blueprint:** `WebPage` + `BreadcrumbList` + `Service` (`provider: #organization`) + `FAQPage`.
- **Internal Links:** `/concert-artist-photography-knoxville`, `/photography`, `/about`, `/contact`.

---

## 4. Rollout Sequence & Verification Checklist

1. **Batch 1 (Tier 1 Core Audio):** Build `/services/music-production`, `/services/custom-music-production`, `/services/custom-beats`, `/services/music-composition`, and cross-link with `/knoxville-mixing-mastering` and `/knoxville-recording-studio`.
2. **Batch 2 (Tier 2 Licensing, Sound & Aerial):** Build `/services/sync-licensing`, `/services/sound-design`, and `/services/drone-photography`, cross-linking with `/concert-artist-photography-knoxville` and `/photography`.
3. **Per-Release Requirements:**
   - Add each route to `src/app/sitemap.ts`, `functions/index.js` (`ROUTE_MAP`), `scripts/prepare-hosting.mjs` (`HTML_FILES`, `MARKDOWN_PAGES`, RSC `__PAGE__.txt` aliases), and `scripts/test-agent-readiness.mjs`.
   - Confirm `npx tsc --noEmit`, `npm run build`, and `npm test` pass with 0 missing CSS classes, valid JSON-LD, and >= 1,500 chars of crawlable no-JS HTML text per page.
