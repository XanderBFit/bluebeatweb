# Blue Beat Productions — Flagship Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform `bluebeatproductions.com` into Alexander Blue's flagship multi-disciplinary creative-director, music production, and live-concert photography portfolio backed by 43 curated WebP selects, 10 human studio masters, a live Web Audio visualizer, his 4 connected ventures (`airtightaudio.com`, `bluecatcollective.com`, `flyscruffycity.com`, `simmerdowncentral.com`), and a 4-lane "Work With Me" conversion engine.

**Architecture:** Preserve Next.js `16.2.4` static export (`output: 'export'`) + Firebase Hosting + `bluebeatWeb` Cloud Function (RFC 9110 HTML/Markdown negotiation + `/api/contact`). Generate optimized WebP photography and 192 kbps web MP3s into `public/` with typed data manifests in `src/data/`, author all new styles as `.bb-*` classes inside precompiled `src/app/globals.css`, upgrade `/` and `/about`, add `/photography`, and extend `prepare-hosting.mjs`, `functions/index.js`, `firebase.json`, `sitemap.ts`, `llms.txt`, and `test-agent-readiness.mjs` in lockstep.

**Tech Stack:** Next.js 16.2.4, React 19.2.4, TypeScript 5, Framer Motion 11, Lenis, Lucide React, Web Audio API (`AnalyserNode`), Python Pillow + `ffmpeg` (one-time asset pipeline), Node.js built-in test assertions (`scripts/test-agent-readiness.mjs`).

**Spec:** `docs/superpowers/specs/2026-11-27-flagship-portfolio-design.md`

## Global Constraints

- **Next.js static export:** `output: 'export'`, `images: { unoptimized: true }`; no server components relying on runtime Node APIs at request time.
- **Precompiled CSS invariant:** `tailwindcss` is not installed in `package.json`. Every `className` token in every TSX file must exist in `src/app/globals.css` (`checkStaticCssClasses()` must report `0` missing classes).
- **Zero wedding photos:** Strictly exclude `E:\Box\01 - Portfolio Selects (Best Photos)\03 - Weddings & Events`; ship exactly **43** photos (`35` Live Music & Concerts + `8` Artist Portraits & Festival Culture).
- **Zero Suno / AI audio & Tess Henry filter:** Strictly exclude `8 Ball Corner Pocket`, `Bumping A Goose`, and any Tess Henry track except `Notion - Tess & Blue.mp3`.
- **Rights & credit accuracy:** Solo tracks (`7`) carry `One-Stop ASCAP Pre-Cleared` and sole-composer JSON-LD metadata; collaborations (`3`: *Decadence*, *Spill The Tea*, *Notion*) carry `Production & Mix Showcase` and accurate co-artist credits without sole-composer/one-stop claims.
- **Agent-readiness & SEO invariants:** Every route (`/`, `/photography`, `/about`, `/contact`, `/privacy`) must serve HTTP 200 HTML (`>= 1500` chars no-JS plain text, sequential `H1 → H2 → H3` headings, canonical, `og:image`, `og:type`, `is-agentic-site-type="business"`, JSON-LD) and HTTP 200 Markdown (`>= 800` chars, `Vary: Accept`), plus `404` HTML/Markdown, `/llms.txt` (`## When to Use Blue Beat Productions`), `/sitemap.xml`, and `/api/contact`.
- **No unrequested production deploy:** Verify locally via `npm run build` + `npm test` + visual inspection; do not run `firebase deploy` without user go-ahead.

## Review Focus

1. **Missing CSS tokens in precompiled `globals.css`:** Adding a Tailwind utility not present in line 1 of `globals.css` silently breaks layout and fails `checkStaticCssClasses()`. Pinned in Task 5 (`checkStaticCssClasses()` expanded to cover every active & new TSX file).
2. **Wedding or Suno file leakage:** An overly broad glob in the asset script could import `03 - Weddings & Events` or a Suno-tagged MP3. Pinned in Task 1 verification assertions (`count === 43`, zero wedding paths, zero `suno` bytes across `public/audio/*.mp3`).
3. **Web Audio `AudioContext` autoplay & `createMediaElementSource` single-bind errors:** Calling `createMediaElementSource()` twice on the same `<audio>` element throws `InvalidStateError` in browsers, and `AudioContext` starts `suspended` until a user gesture. Pinned in Task 3 by caching the source node in a `useRef`, calling `audioCtx.resume()` inside click handlers, and falling back cleanly to idle animation on error.
4. **Heading hierarchy skip (`H1 → H3` or `H2 → H4`):** Adding cards with `<h4>` directly under `<h2>` fails `assertSequentialHeadings()` in `test-agent-readiness.mjs`. Pinned in Task 5 across `/`, `/photography`, `/about`, `/contact`, `/privacy`.
5. **Firebase static route / RSC prefetch mismatch for `/photography`:** Omitting `/photography` from any of `functions/index.js`, `scripts/prepare-hosting.mjs`, `firebase.json`, or `src/app/sitemap.ts` causes 404s or broken client navigation. Pinned in Task 5 via `npm run build && npm test` testing `/photography` HTML, Markdown, dotted `__PAGE__.txt` alias, `/visuals.html` → `/photography` 301 redirect, and sitemap inclusion.

---

### Task 1: Media Optimization Pipeline & Typed Data Manifests

**Files:**
- Create: `scripts/import-portfolio-assets.py`
- Create: `public/images/portfolio/thumbs/*.webp` (`43` files)
- Create: `public/images/portfolio/full/*.webp` (`43` files)
- Create: `public/audio/f-to-the-unk.mp3`, `public/audio/recline-your-vibe.mp3`, `public/audio/3am-and-barefoot.mp3`, `public/audio/decadence.mp3`, `public/audio/spill-the-tea.mp3`, `public/audio/notion.mp3`
- Create: `src/data/photography.ts`
- Create: `src/data/audioCatalog.ts`
- Create: `src/data/ventures.ts`

**Interfaces:**
- Consumes: `E:\Box\01 - Portfolio Selects (Best Photos)\01 - Live Music & Concerts` (`35` JPGs), `E:\Box\01 - Portfolio Selects (Best Photos)\02 - Artist Portraits & Festival Culture` (`8` JPGs), and the `6` selected clean master audio files from `E:\Box\03 - Music Portfolio (Final Masters)`.
- Produces:
  - `src/data/photography.ts`: exports `PhotoCategory = 'concerts' | 'portraits'`, `PhotoItem` (`id`, `slug`, `title`, `artist`, `shoot`, `category`, `location`, `year`, `width`, `height`, `orientation: 'landscape' | 'portrait'`, `thumbSrc`, `fullSrc`, `caption`, `featuredOnHome: boolean`, `featuredInHero: boolean`), `PHOTO_ITEMS: PhotoItem[]` (`43` entries: `18` `featuredOnHome`, `4` landscape `featuredInHero`), `HOME_PHOTOS`, `HERO_PHOTOS`, `PHOTO_SHOOTS: string[]`.
  - `src/data/audioCatalog.ts`: exports `AudioCategory = 'sync-funk' | 'solo-masters' | 'collaborations'`, `AudioTrack` (`id`, `title`, `artists`, `category`, `genre`, `bpm`, `key`, `src`, `rightsLabel`, `isOneStopAscap: boolean`, `creditRole`, `description`, `productionChops`, `gearUsed`, `useCase`), `AUDIO_TRACKS: AudioTrack[]` (`10` entries).
  - `src/data/ventures.ts`: exports `VentureItem` (`id`, `name`, `domain`, `url`, `role`, `tagline`, `description`, `accent`), `VENTURES: VentureItem[]` (`airtightaudio.com`, `bluecatcollective.com`, `flyscruffycity.com`, `simmerdowncentral.com`).

- [ ] **Step 1: Write `scripts/import-portfolio-assets.py`**
  Read strictly from `01 - Live Music & Concerts` and `02 - Artist Portraits & Festival Culture` (explicitly ignore `03 - Weddings & Events`). Apply `ImageOps.exif_transpose()`, save `thumbs/<slug>.webp` (max 900px, quality 82) and `full/<slug>.webp` (max 2000px, quality 86), copy/transcode the 6 new MP3s (`ffmpeg -y -i ... -codec:a libmp3lame -b:a 192k -map_metadata -1` for *Decadence* WAV and *Spill The Tea* 18.6 MB MP3; copy the 4 clean MP3s under 12 MB), and emit `src/data/photography.ts` with exact dimensions, editorial titles/captions, `18` varied `featuredOnHome` items, and `4` horizontal `featuredInHero` items (`311 - P-Nut Bassist Golden Beams`, `Stick Figure - Full Band Amber Stage Wide`, `THA Live - Dave Guitar Solo Neon Beams`, `Little Stranger - Full Stage Blue & Amber`).

- [ ] **Step 2: Run the asset pipeline & verify strict media invariants**
  Run: `python scripts/import-portfolio-assets.py` followed by a Node/Python check asserting:
  - Exactly `43` files in `public/images/portfolio/thumbs/` and `43` in `public/images/portfolio/full/`.
  - `0` filenames containing `wedding`, `scott`, `bri`, `quarry`, or `arch`.
  - All `10` MP3 files exist in `public/audio/` (`> 100 KB` each, each `< 13 MB`), and `0` files contain `suno` in header/tail bytes.

- [ ] **Step 3: Author `src/data/audioCatalog.ts` and `src/data/ventures.ts`**
  Define the 10-track `AUDIO_TRACKS` catalog (exact rights/credit split: 7 solo `One-Stop ASCAP Pre-Cleared` tracks + 3 `Production & Mix Showcase` collaborations: *Decadence*, *Spill The Tea*, *Notion*) and the 4 live `VENTURES` entries (`https://airtightaudio.com`, `https://bluecatcollective.com`, `https://flyscruffycity.com`, `https://simmerdowncentral.com`).

- [ ] **Step 4: Type-check data modules**
  Run: `npx tsc --noEmit`
  Expected: Exit code `0`.

---

### Task 2: Flagship Stylesheet Extensions, Navbar & Cinematic Hero

**Files:**
- Modify: `src/app/globals.css` (append semantic `.bb-*` classes for hero backdrop crossfade, editorial photo bento/masonry grid, lightbox controls, Web Audio canvas, ventures grid, `/photography` archive filters, and upgraded cards)
- Modify: `src/components/Navbar.tsx`
- Modify: `src/components/Hero.tsx`
- Modify: `src/components/AwardsBanner.tsx`

**Interfaces:**
- Consumes: `HERO_PHOTOS` from `src/data/photography.ts`, `studioSound` from `src/utils/studioSound.ts`, `StudioCanvas` from `src/components/StudioCanvas.tsx`.
- Produces:
  - Updated `Navbar` with links: `Photography` (`/photography`), `Music` (`/#audio-proof`), `Capabilities` (`/#capabilities`), `Ventures` (`/#about`), `About` (`/about`), and primary CTA `Work With Me`.
  - Updated `Hero` with cross-fading full-bleed `HERO_PHOTOS` background beneath `StudioCanvas` + obsidian vignette, `<h1>` `BLUE BEAT` + `ALEXANDER BLUE · PRODUCTIONS`, hook *"Music producer. Concert photographer. Creative technologist."*, and dual CTAs (`Explore the Work` → `#portfolio`, `Work With Me` → `#contact-cta`). No `$75` pricing in hero.
  - Updated `AwardsBanner` 6-card credential strip adding Live Tour Photography and FAA Part 107 / Creative Tech (`Fly Scruffy City`, `Airtight Audio`, `Blue Cat Collective`).

- [ ] **Step 1: Append clean `.bb-*` component styles to `src/app/globals.css`**
  Author responsive `.bb-hero-photo-*`, `.bb-gallery-*`, `.bb-lightbox-*`, `.bb-visualizer-*`, `.bb-ventures-*`, `.bb-pill-*`, and `.bb-work-lane-*` classes using the existing `#030712` / `#22d3ee` / `#3b82f6` palette and `--gutter` spacing. Avoid adding uncompiled Tailwind utilities not already in line 1 of `globals.css`.

- [ ] **Step 2: Update `Navbar.tsx`, `Hero.tsx`, and `AwardsBanner.tsx`**
  Ensure sequential headings (`Hero` has the sole `<h1>`; `AwardsBanner` uses `<h2>` and `<h3>`), clean contrast over the cross-fading stage imagery, and keyboard accessibility.

- [ ] **Step 3: Type-check**
  Run: `npx tsc --noEmit`
  Expected: Exit code `0`.

---

### Task 3: Editorial Photography Showcase, Full `/photography` Archive & Upgraded 10-Track `AudioReel`

**Files:**
- Create: `src/components/PhotoLightbox.tsx` (reusable keyboard-navigable full-screen lightbox: Esc, ArrowLeft, ArrowRight, photo metadata, shoot credit, *"Book a Shoot Like This"* CTA)
- Modify: `src/components/Portfolio.tsx` (home showcase of `HOME_PHOTOS` (`18`) with `All Selects (18)`, `Live Concerts`, `Portraits & Festival` filters, `PhotoLightbox`, and `/photography` CTA link)
- Create: `src/app/photography/page.tsx` + `src/components/PhotographyArchive.tsx` (full `43`-photo archive with category tabs, artist/shoot filter chips, lazy-loaded WebP thumbs, `PhotoLightbox`, sequential `H1 → H2 → H3`, `buildPageMetadata`, `getPageJsonLd` + `ImageGallery` JSON-LD, and `>= 1500` chars no-JS text)
- Modify: `src/components/AudioReel.tsx` (10-track `AUDIO_TRACKS` console, category filter tabs `All (10)` / `Sync & Funk (3)` / `Solo Masters (4)` / `Collaborations (3)`, per-track `rightsLabel` badge, and live Web Audio `AnalyserNode` `<canvas>` visualizer with cached `MediaElementAudioSourceNode` ref, `resume()` on user gesture, and clean idle fallback)

**Interfaces:**
- Consumes: `PHOTO_ITEMS`, `HOME_PHOTOS`, `PHOTO_SHOOTS` from `src/data/photography.ts`; `AUDIO_TRACKS` from `src/data/audioCatalog.ts`; `buildPageMetadata`, `getPageJsonLd` from `src/lib/seo.ts`.
- Produces:
  - `PhotoLightbox({ photos, activeIndex, onClose, onNavigate, onBookShoot })`
  - `Portfolio` section (`id="portfolio"`) for `/`
  - `PhotographyArchive` client grid + `/photography` static route
  - `AudioReel` section (`id="audio-proof"`) dispatching `bluebeat:select-track` custom events to `Contact`

- [ ] **Step 1: Build `src/components/PhotoLightbox.tsx` and rebuild `src/components/Portfolio.tsx`**
  Remove all placeholder PNG references (`p1.png`, `p2.png`, `p3.png`, `hero.png`, `bts.png`). Render `HOME_PHOTOS` (`18`) in an editorial responsive grid with `loading="lazy"`, clean aspect handling for portrait/landscape frames, and `PhotoLightbox` integration. Clicking *"Book a Shoot Like This"* dispatches `bluebeat:select-service` (`'Concert & Artist Photography'`) and scrolls to `#contact-cta` (or navigates to `/contact` when used on `/photography`).

- [ ] **Step 2: Build `src/components/PhotographyArchive.tsx` and `src/app/photography/page.tsx`**
  Render all `43` photos with category & shoot filters, editorial intro copy (`>= 1500` chars rendered in static HTML for no-JS/SEO readiness), `Navbar`, `StructuredData` (`BreadcrumbList` + `ImageGallery`), and footer matching `/about`.

- [ ] **Step 3: Upgrade `src/components/AudioReel.tsx` with 10 tracks & real Web Audio `AnalyserNode` canvas**
  Implement single-bind `MediaElementAudioSourceNode` via `useRef`, `AnalyserNode` (`fftSize = 64`, `smoothingTimeConstant = 0.8`), `requestAnimationFrame` canvas renderer drawing live cyan-to-blue spectrum bars when playing and a calm ambient baseline when paused, category tabs, per-track `rightsLabel` + artist credit display, and *"Book / License Similar Sound"* CTA.

- [ ] **Step 4: Type-check**
  Run: `npx tsc --noEmit`
  Expected: Exit code `0`.

---

### Task 4: Polymath & Ventures Ecosystem (`AboutTheArchitect` + `/about`), 4-Lane Money Engine & Unified `Contact`

**Files:**
- Modify: `src/components/AboutTheArchitect.tsx` (ensure `H2 → H3` sequential headings — fix existing `<h4>` skip — add the 4-card **Connected Ventures Ecosystem** linking to `airtightaudio.com`, `bluecatcollective.com`, `flyscruffycity.com`, `simmerdowncentral.com`, and link to `/about`)
- Modify: `src/components/MusicServices.tsx` (upgrade into 4-Lane **"Work With Me"** money engine preserving `#capabilities`, `#mixing`, `#mastering`, `#song-composition`, `#session-musicians` compatibility anchors and transparent `$75 / Master` specs)
- Modify: `src/components/Contact.tsx` (reframe heading to *"Let's Build Something Unforgettable."*, expand `PROJECT_TYPES` pills to cover Mixing/Production, Mastering `$75/Track`, Concert & Artist Photography, Sync Licensing & Session Keys, and Creative Direction / Hiring Inquiry; keep `/api/contact` JSON payload intact; add `/photography` and venture links to footer)
- Modify: `src/app/page.tsx` (compose final home order: `Hero` → `AwardsBanner` → `Portfolio` → `AudioReel` → `AboutTheArchitect` → `MusicServices` → `MusicianProof` → `StudioFAQ` → `Contact`)
- Modify: `src/app/about/page.tsx` (upgrade into full Creative Director, Founder & Ventures Bio page showcasing all 5 properties, photography/music/broadcast/tech credentials, and links to `/photography`, `/#audio-proof`, `/contact`)

**Interfaces:**
- Consumes: `VENTURES` from `src/data/ventures.ts`; `STUDIO_INFO`, `buildPageMetadata`, `getPageJsonLd`, `getHomeJsonLd` from `src/lib/seo.ts`.
- Produces: Final home page composition, upgraded `/about`, and unified client/employer intake wired to `bluebeat:select-track` and `bluebeat:select-service`.

- [ ] **Step 1: Upgrade `AboutTheArchitect.tsx`, `MusicServices.tsx`, and `Contact.tsx`**
  Fix `AboutTheArchitect.tsx` heading levels (`<h2>` → `<h3>`, never `<h4>` directly under `<h2>`), embed `VENTURES` external cards with `target="_blank" rel="noopener noreferrer"`, update `MusicServices.tsx` 4-lane cards and `Contact.tsx` 5 inquiry pills + footer links.

- [ ] **Step 2: Update `src/app/page.tsx` and `src/app/about/page.tsx`**
  Wire `Portfolio` and `AboutTheArchitect` onto `/` in the approved flow, and upgrade `/about` into the deeper Creative Director & Ventures Bio page with sequential headings and direct links.

- [ ] **Step 3: Type-check**
  Run: `npx tsc --noEmit`
  Expected: Exit code `0`.

---

### Task 5: SEO, Agent-Readiness, Firebase Hosting Sync & Full Verification

**Files:**
- Modify: `src/lib/seo.ts` (update `STUDIO_INFO.sameAs` with `airtightaudio.com`, `bluecatcollective.com`, `flyscruffycity.com`; expand `knowsAbout`, `STUDIO_FAQS` (+2 photography & creative-direction/hiring FAQs), `hasOfferCatalog`, and per-track `AUDIO_REEL_ITEMS` JSON-LD using `AUDIO_TRACKS` with accurate solo vs collab `byArtist`/`composer`)
- Modify: `src/app/layout.tsx` (update default metadata title/description/keywords for flagship portfolio positioning while preserving `is-agentic-site-type="business"`, `og:image`, and icons)
- Modify: `src/app/sitemap.ts` (add `/photography` with `lastModified: '2026-11-27'`)
- Modify: `public/llms.txt` and `public/llms-full.txt` (update with 43-photo archive, 10-track human audio reel with accurate credits, connected ventures, and 4 hiring/booking lanes; preserve `## When to Use Blue Beat Productions`)
- Modify: `scripts/prepare-hosting.mjs` (add `'photography.html'`, `MARKDOWN_PAGES['photography.md']`, `'photography'` in RSC alias loop, and refresh `index.md`, `about.md`, `contact.md`, `404.md`)
- Modify: `functions/index.js` (add `ROUTE_MAP['/photography'] = 'photography'`; point `LEGACY_REDIRECTS['/visuals.html'] = '/photography'`)
- Modify: `firebase.json` (update `/visuals.html` → `/photography` 301; add `/photography.html` → `/photography` 301)
- Modify: `scripts/test-agent-readiness.mjs` (expand `checkStaticCssClasses()` TSX list with `src/app/photography/page.tsx`, `src/components/PhotographyArchive.tsx`, `src/components/Portfolio.tsx`, `src/components/PhotoLightbox.tsx`, `src/components/AboutTheArchitect.tsx`; add `/photography` to the route audit loop and RSC alias check; add `/visuals.html` → `/photography` redirect check; update expected sitemap `lastmod` and `/photography` `<loc>`)

**Interfaces:**
- Consumes: All components, routes, and data modules from Tasks 1–4.
- Produces: Fully built `out/` + `functions/pages/` + passing `npm test` suite.

- [ ] **Step 1: Update `src/lib/seo.ts`, `src/app/layout.tsx`, `src/app/sitemap.ts`, `public/llms.txt`, and `public/llms-full.txt`**
  Ensure JSON-LD preserves `"LocalBusiness"`, `"Organization"`, `"ContactPoint"`, `"PostalAddress"`, `"75.00"`, and `"FAQPage"`, while accurately reflecting the 10-track reel (7 solo ASCAP + 3 production/mix collaborations) and 4 connected ventures.

- [ ] **Step 2: Synchronize `scripts/prepare-hosting.mjs`, `functions/index.js`, `firebase.json`, and `scripts/test-agent-readiness.mjs`**
  Ensure `/photography` has full HTML + Markdown (`>= 800` chars) + RSC dotted alias support and `/visuals.html` redirects 301 to `/photography`.

- [ ] **Step 3: Run full build, lint, and agent-readiness test suite**
  Run: `npm run build && npm test`
  Expected:
  - `next build` exits `0` with static routes `/`, `/photography`, `/about`, `/contact`, `/privacy`, `/_not-found`.
  - `prepare-hosting.mjs` outputs `6 HTML + 6 Markdown`.
  - `npm test` outputs `ALL LOCAL AGENT READINESS & SEO CHECKS PASSED` with `0 missing CSS classes` across all components and all 5 routes passing no-JS HTML, Markdown negotiation, sequential headings, JSON-LD, sitemap, `llms.txt`, RSC aliases, and `/api/contact`.

- [ ] **Step 4: Visual smoke check on local preview**
  Start local static server (or `npm run dev`), inspect `/` and `/photography` in the browser to confirm hero contrast, all WebP images loading cleanly (0 broken images, 0 console errors), lightbox keyboard navigation, live Web Audio visualizer animating during playback, and mobile responsiveness.
