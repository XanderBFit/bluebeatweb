# Blue Beat Productions — Flagship Creative-Director & Artist Portfolio Design

**Date:** 2026-11-27  
**Author:** Alex Hamrick (Alexander Blue) + Antigravity  
**Status:** Ready for User Approval (post builder-check & owner feedback)  
**Repo:** `f:\BLUE BEAT PRODUCTIONS WEBSITE ANTIGRAVITY`  
**Source Media Hub:** `E:\Box` (`43` concert & portrait/festival selects + `10` clean human studio masters)

---

## 1. Intent & The Why

Transform `bluebeatproductions.com` from a local Knoxville recording-studio storefront (`"$75 masters · 48-hr turnaround"`) into an unmistakable **Flagship Personal Creative-Director, Musician & Visual Artist Portfolio** for **Alex Hamrick (Alexander Blue / DJ Blue)** — built to make both **potential employers** (agencies, music/media companies, production houses, tech teams) and **paying clients** (artists, bands, music supervisors, festival promoters, commercial brands) stop in the first 3 seconds and think *"whoa, this guy's incredible,"* while giving anyone with a budget an immediate, frictionless way to hire or book him.

### Core Strategy: *"Awe First, Money Second"*
- Leading the hero with discount mastering copy puts visitors in price-comparison mode before they see the caliber of Alex's work.
- Instead, the site opens with **immediate visual and sonic proof**: real live-concert photography (311, Stick Figure & Iya Terra, Little Stranger, Matt Poynter, Chalk Dinosaur, THA/JS, Camp Reggae, Cosmic Shift), instant-play 100% human studio masters, and a **Connected Ventures Ecosystem** proving Alex builds and runs real properties across music tech, publishing, aerial media, and broadcast (`airtightaudio.com`, `bluecatcollective.com`, `flyscruffycity.com`, `simmerdowncentral.com`).
- Once authority is established, visitors flow cleanly into a **4-Lane "Work With Me" Money Engine** and unified client/employer intake that preserves all existing studio services (including `$75` mastering) while unlocking photography/concert shoots, sync licensing, and creative-director/tech hiring inquiries.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
1. **3-Second Visual & Brand Elevation (`Hero.tsx`):** Full-bleed atmospheric stage-photo hero with smooth cross-fading of 4 signature horizontal live-concert frames layered beneath the existing WebGL `StudioCanvas` and dark vignette, positioning **Alexander Blue / Blue Beat Productions** as *Music Producer · Concert Photographer · Creative Director · Technologist*. No `$75` pricing in the hero.
2. **Real Photography Front & Center (`Portfolio.tsx` + `/photography`):** Replace the hidden, placeholder-filled `Portfolio.tsx` with a flagship **Editorial Photography Showcase** on `/` (18 curated hero shots across *Live Concerts* and *Portraits & Festival Culture*) PLUS a dedicated **`/photography`** gallery route displaying all **43 curated selects** (`35` Live Music & Concerts + `8` Artist Portraits & Festival Culture) with shoot/category filtering and a keyboard-navigable full-screen lightbox. **Zero wedding photos included** (explicitly excluded per owner instruction).
3. **10-Track 100% Human Audio Console + Real Visualizer (`AudioReel.tsx`):** Expand `AudioReel.tsx` from 4 tracks to **10 verified human studio masters** (zero AI/Suno tracks) across 3 filter tabs (*Sync & Funk*, *Solo Masters & Score*, *Collaborations*), with per-track credit and rights metadata (distinguishing 100% one-stop ASCAP solo masters from *Production & Mix Showcase* collaborations) and a real **Web Audio API (`AnalyserNode`) live frequency canvas visualizer** (with graceful idle/fallback state).
4. **Polymath Proof & Connected Ventures Ecosystem (`AboutTheArchitect.tsx` + `/about`):** Bring an upgraded `AboutTheArchitect.tsx` onto `/` highlighting all 4 disciplines AND a live **Ventures Built by Alex** showcase linking directly to:
   - **Airtight Audio** (`https://airtightaudio.com`) — Music Tech & Sync Licensing Platform
   - **Blue Cat Collective** (`https://bluecatcollective.com`) — Independent Music Publishing
   - **Fly Scruffy City** (`https://flyscruffycity.com`) — FAA Part 107 Commercial Drone & Aerial Media
   - **Simmer Down Central** (`https://simmerdowncentral.com`) — #1 Best Podcast & Radio Show (WOZO 103.9 / WUTK 90.3 FM)
   Also rework `src/app/about/page.tsx` into the deeper **Creative Director & Ventures Bio** page complementing the `/` summary (preserving studio credentials, location, and direct contact).
5. **4-Lane "Work With Me" Money Engine & Unified Intake (`MusicServices.tsx` + `Contact.tsx`):** Organize paid work into 4 clear lanes (Music Production / Mix & `$75` Mastering; Concert, Artist & Commercial Photography + Drone via Fly Scruffy City; Sync Licensing via Airtight Audio / Blue Cat Collective & Session Keys; Creative Direction, Consulting & Full-Time/Contract Roles), all wiring into the upgraded `Contact.tsx` inquiry pills and Calendly booking.
6. **Zero Regression on SEO, Agent-Readiness & Firebase Hosting:** Keep `npm run build` (`next build && node scripts/prepare-hosting.mjs`) and `npm test` (`scripts/test-agent-readiness.mjs`) 100% passing, cleanly integrating `/photography` across Firebase Hosting, Cloud Function Markdown negotiation, `sitemap.xml`, `llms.txt`, and `llms-full.txt`.

### Non-Goals
- No CMS, database, authentication, or Stripe cart in this phase (static export + Firebase Cloud Function `/api/contact` + Calendly).
- **No wedding photography** anywhere on the site (`E:\Box\01 - Portfolio Selects (Best Photos)\03 - Weddings & Events` is strictly excluded).
- **No Suno / AI-generated tracks** (`8 Ball Corner Pocket` and `Bumping A Goose` are excluded) and no Tess Henry tracks other than *Notion — Tess & Blue*.
- Do not deploy to live Firebase production automatically without explicit user go-ahead after local build & visual verification.

### Anti-Goals
- **Bloated media:** Never copy multi-megabyte raw JPEGs or 100 MB+ WAVs into `public/`. All 43 images must be optimized WebP (`thumbs/` + `full/`), and all 10 audio tracks must be web-optimized MP3s (~192 kbps; *Decadence* transcoded from WAV via `ffmpeg`, and oversized MP3s like *Spill The Tea* optionally normalized to 192 kbps if needed for fast streaming).
- **Placeholder imagery:** Zero AI/stock PNGs (`p1.png`, `p2.png`, `p3.png`, `hero.png`, `bts.png`) in the photography showcase.
- **Misrepresented rights or credits:** Never label collaborator tracks as 100% sole-composer one-stop ASCAP in UI copy or JSON-LD.
- **Broken CSS or heading hierarchy:** Every className token used in TSX must exist in `src/app/globals.css` (`checkStaticCssClasses()` = 0 missing classes), and every page must maintain strict sequential headings (`H1 → H2 → H3`).

---

## 3. Approaches Considered

| Approach | Summary | Tradeoffs | Verdict |
| :--- | :--- | :--- | :--- |
| **Option 1: Flagship Creative-Director Portfolio ("Awe First, Hire Second")** | Elevated flagship `/` uniting Hero + Authority Strip + 18-Photo Editorial Showcase + 10-Track Real Audio Console + Polymath & Ventures Ecosystem + 4-Lane Money Engine + Unified Intake, backed by `/photography` (full 43-photo archive) and upgraded `/about`. | Larger upfront media prep (43 WebP pairs + 6 new MP3s + `/photography` Firebase/agent-readiness wiring), but maximizes awe for employers and paying clients alike while giving serious visitors deep browseable proof. | **Selected** |
| **Option 2: Ultra-Lean Single-Page Showreel** | Single `/` page with 12 photos and 6 tracks, no `/photography` archive. | Faster to ship, but hides ~31 top concert/artist photos and depth when promoters or employers dig in. | Rejected |
| **Option 3: Split-Lane Portal ("Choose Your World")** | 3-door landing screen splitting Sound, Visuals, and Tech into separate silos. | Separates audiences, but dilutes the immediate shock value of seeing Alex's full multi-disciplinary range together on one flagship page. | Rejected |

---

## 4. Technical & Platform Constraints (Verified Against Codebase)

1. **Framework & Static Export:** Next.js `16.2.4` (`output: 'export'`, `images: { unoptimized: true }`), React `19.2.4`, Framer Motion `11`, Lenis smooth scroll, Lucide icons.
2. **Precompiled CSS (`src/app/globals.css`):** `tailwindcss` is not installed in `package.json`; `globals.css` holds a fixed compiled Tailwind v3 utility set plus custom `.bb-*` classes. `scripts/test-agent-readiness.mjs` validates every TSX class token against `globals.css`. **Rule:** Author new layout/visual rules as semantic `.bb-*` classes in `src/app/globals.css`, reuse existing tokens safely, and add `src/app/photography/page.tsx`, `src/components/Portfolio.tsx`, `src/components/AboutTheArchitect.tsx`, and any new components to `checkStaticCssClasses()`.
3. **Firebase Hosting + Agent-Ready Cloud Function Sync:** Adding `/photography` must update all 5 synchronized files:
   - `src/app/photography/page.tsx`
   - `src/app/sitemap.ts` (add `/photography`; keep `lastmod` consistent with `scripts/test-agent-readiness.mjs`)
   - `scripts/prepare-hosting.mjs` (add `'photography.html'` to `HTML_FILES`, `'photography.md'` to `MARKDOWN_PAGES`, `'photography'` to the RSC dotted `__PAGE__.txt` alias loop, and update `index.md`, `about.md`, `contact.md`, `404.md`)
   - `functions/index.js` (`ROUTE_MAP['/photography'] = 'photography'`; update `LEGACY_REDIRECTS['/visuals.html'] = '/photography'`)
   - `firebase.json` (update `/visuals.html` redirect → `/photography`; add `/photography.html` → `/photography` 301 redirect)
4. **Agent-Readiness & SEO Invariants (`scripts/test-agent-readiness.mjs`):**
   - Preserve `<html lang="en">`, canonicals, `og:image` (`/og-image.png`), `og:type`, `is-agentic-site-type="business"`.
   - Enforce sequential headings (`H1 → H2 → H3`), `>= 1500` chars no-JS HTML text, and `>= 800` chars Markdown text on `/`, `/photography`, `/about`, `/contact`, `/privacy`.
   - Preserve required Home JSON-LD anchors (`LocalBusiness`, `Organization`, `ContactPoint`, `PostalAddress`, `"75.00"` Offer, `FAQPage`, `Person`, `ItemList` for Audio Reel) while expanding `sameAs` (`flyscruffycity.com`, `airtightaudio.com`, `bluecatcollective.com`), `knowsAbout`, `hasOfferCatalog`, and accurate per-track `MusicRecording` credits.
   - Keep `public/llms.txt` and `public/llms-full.txt` updated (retaining `## When to Use Blue Beat Productions`).
   - Keep `/api/contact` payload contract (`name`, `email`, `phone`, `stemLink`, `details`, `projectType`, `selectedTrack`, `company`) intact.

---

## 5. Exact Media & Content Specification

### 5.1 Curated Photography (`43` Photos — Zero Weddings)
- **Source:** `E:\Box\01 - Portfolio Selects (Best Photos)`:
  - `01 - Live Music & Concerts` (`35` photos: 311 Atlanta, Stick Figure & Iya Terra, THA Live, JS Live, Little Stranger, Matt Poynter / Salvage Station, Chalk Dinosaur, Cosmic Shift)
  - `02 - Artist Portraits & Festival Culture` (`8` photos: Camp Reggae portraits/crowd/stage mural, Little Stranger & The Movement Woodland Jam, Salvage Station Vintage Truck Emblem, Surrounded By The Sound Live Festival Painters)
  - **Excluded:** `03 - Weddings & Events` (0 photos imported or displayed).
- **Web Optimization (`scripts/import-portfolio-assets.py`):**
  - Thumbnails: `public/images/portfolio/thumbs/<slug>.webp` (max `900px` long edge, quality `82`, EXIF-transposed)
  - Lightbox full: `public/images/portfolio/full/<slug>.webp` (max `2000px` long edge, quality `86`, EXIF-transposed)
  - Typed manifest: `src/data/photography.ts` (`43` items, `18` flagged `featuredOnHome`, `4` landscape shots flagged `featuredInHero`).

### 5.2 Curated 10-Track Audio Reel (`0` Suno / AI Tracks)
Stored in `public/audio/` and typed in `src/data/audioCatalog.ts` with explicit per-track `category`, `creditRole`, `artists`, and `rightsLabel`:

| # | Track Title | Audio File (`public/audio/`) | Tab Category | Artists / Credit | Rights / Showcase Label |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Don't Lose Your Groove | `dont-lose-your-groove.mp3` *(existing)* | Sync & Funk | Alexander Blue | One-Stop ASCAP Pre-Cleared |
| 2 | The Get Down | `the-get-down.mp3` *(existing)* | Sync & Funk | Alexander Blue | One-Stop ASCAP Pre-Cleared |
| 3 | F to the UNK | `f-to-the-unk.mp3` *(new from Box)* | Sync & Funk | Alexander Blue | One-Stop ASCAP Pre-Cleared |
| 4 | Euphoric Distraction | `euphoric-distraction.mp3` *(existing)* | Solo Masters | Alexander Blue | One-Stop ASCAP Pre-Cleared |
| 5 | So Damn Easy | `so-damn-easy.mp3` *(existing)* | Solo Masters | Alexander Blue | One-Stop ASCAP Pre-Cleared |
| 6 | Recline Your Vibe | `recline-your-vibe.mp3` *(new from Box)* | Solo Masters | Alexander Blue | One-Stop ASCAP Pre-Cleared |
| 7 | 3AM & Barefoot | `3am-and-barefoot.mp3` *(new from Box)* | Solo Masters | Alexander Blue | One-Stop ASCAP Pre-Cleared |
| 8 | Decadence | `decadence.mp3` *(transcoded from Box WAV via ffmpeg, 192 kbps)* | Collaborations | Amelia Doll & Alexander Blue | Production & Mix Showcase |
| 9 | Spill The Tea | `spill-the-tea.mp3` *(re-encoded to 192 kbps MP3 for fast web stream)* | Collaborations | Amelia Doll & Alexander Blue | Production & Mix Showcase |
| 10 | Notion | `notion.mp3` *(new from Box)* | Collaborations | Tess & Alexander Blue | Production & Mix Showcase |

- **JSON-LD Integrity:** Solo ASCAP tracks use `byArtist` & `composer` = Alex Hamrick (`#founder`). Collaboration tracks list exact artist credit strings (e.g., `Amelia Doll & Alexander Blue`) and are marked as production/mix/master credits without falsely claiming sole composition or solo one-stop rights.

---

## 6. Page & Component Blueprint

### 6.1 `Navbar.tsx`
- Brand: **BLUE BEAT** · sublabel `ALEXANDER BLUE · CREATIVE STUDIO`
- Desktop links: `Photography` (`/photography`), `Music` (`/#audio-proof`), `Capabilities` (`/#capabilities`), `Ventures` (`/#about`), `About` (`/about`)
- Primary CTA: **Work With Me** (`/#contact-cta` on `/`, `/contact` on subpages)

### 6.2 Home Page (`src/app/page.tsx`) — Section Flow
1. **`Hero.tsx`:** Full-bleed cross-fading stage-photo backdrop (4 landscape hero concert shots) + subtle WebGL `StudioCanvas` + obsidian vignette. Eyebrow (`Knoxville, TN · Blank News 2026 #1 DJ & #1 Podcast · Creative Director`), `<h1>` **BLUE BEAT** + subseal **ALEXANDER BLUE · PRODUCTIONS**, hook (*"Music producer. Concert photographer. Creative technologist."*), positioning line, and two CTAs (**Explore the Work** + **Work With Me**).
2. **`AwardsBanner.tsx`:** 6-card instant authority grid: `#1 Best DJ`, `#1 Best Podcast`, `Live Tour Photography` (311, Stick Figure, Iya Terra, Little Stranger, Salvage Station), `30+ Years at Keys`, `Sync & Publishing` (Airtight Audio / Blue Cat Collective / ASCAP), and `FAA Part 107 & Creative Tech` (Fly Scruffy City / Web & AI Systems).
3. **`Portfolio.tsx` (`#visual-portfolio` / `#portfolio`):** Flagship editorial bento grid on `/` showing **18 curated hero shots** with filter pills (`All Selects (18)`, `Live Concerts`, `Portraits & Festival`), hover metadata, full-screen keyboard lightbox (Next/Prev/Esc + *"Book a Shoot Like This"* CTA), and bottom button linking to `/photography` (*"View Full 43-Photo Archive →"*).
4. **`AudioReel.tsx` (`#audio-proof`):** Master console + **live Web Audio API `<canvas>` frequency spectrum visualizer** (`AnalyserNode`, graceful fallback/idle animation) + 10-track catalog filtered by `All (10)` · `Sync & Funk (3)` · `Solo Masters (4)` · `Collaborations (3)`. Shows per-track rights/showcase badge (`One-Stop ASCAP` vs `Production & Mix Showcase`), BPM/key/production notes, and *"Book / License Similar Sound"* CTA.
5. **`AboutTheArchitect.tsx` (`#about`):** Polymath bio + 4 core discipline cards + **Connected Ventures Ecosystem** (4 clickable external cards with live links to `airtightaudio.com`, `bluecatcollective.com`, `flyscruffycity.com`, and `simmerdowncentral.com`) + link to `/about` (*"Full Bio & Credentials →"*).
6. **`MusicServices.tsx` (`#capabilities`):** Upgraded 4-Lane **"Work With Me"** money engine (preserving `#mixing`, `#mastering`, `#song-composition`, `#session-musicians` compatibility anchors):
   - Lane 1: **Music Production, Mixing & Mastering** (48–72h stem mixing + transparent **$75 / Master**, 48-hr turnaround, 3 free revisions)
   - Lane 2: **Concert, Artist & Aerial Photography** (live touring/festival shoots, artist press kits, plus FAA Part 107 commercial drone via `flyscruffycity.com`)
   - Lane 3: **Sync Licensing, Publishing & Session Keys** (one-stop ASCAP cues via `airtightaudio.com` & `bluecatcollective.com` + 24-bit/96kHz live piano/keys & rhythm section)
   - Lane 4: **Creative Direction, Tech & Full-Time / Contract Roles** (media production leadership, full-stack web & AI workflow architecture for agencies, labels, and teams)
7. **`MusicianProof.tsx` & `StudioFAQ.tsx` (`#faq`):** Retained for conversion depth & `FAQPage` JSON-LD, adding 2 concise FAQs covering photography/drone bookings and creative-director/tech hiring inquiries.
8. **`Contact.tsx` (`#contact-cta` / `#inquiry`):** Reframed as **"Let's Build Something Unforgettable."** Expanded service/inquiry selector pills (`Mixing & Production`, `Mastering ($75/Track)`, `Concert & Artist Photography`, `Sync Licensing & Session Keys`, `Creative Direction / Hiring Inquiry`) + context-flexible link field (Stems, Demo, Shoot Brief, or Role Spec) + direct Calendly + footer with links to `/photography`, `/about`, `/contact`, `/privacy`, `airtightaudio.com`, `bluecatcollective.com`, `flyscruffycity.com`, and `simmerdowncentral.com`.

### 6.3 Dedicated Photography Route (`src/app/photography/page.tsx`)
- Renders all **43 curated selects** (`35` Live Concerts + `8` Portraits & Festival Culture) with category tabs + artist/shoot filter chips (311, Stick Figure & Iya Terra, Little Stranger, THA & JS, Chalk Dinosaur, Matt Poynter, Cosmic Shift, Camp Reggae), lazy-loaded WebP thumbnails, full-screen keyboard lightbox, *"Book a Shoot / Licensing Inquiry"* CTA, `BreadcrumbList` + `ImageGallery` JSON-LD, and paired `photography.md`.

### 6.4 Upgraded About Route (`src/app/about/page.tsx`)
- Reworked into the deeper **Creative Director, Founder & Ventures Bio** page: full career narrative (music, photography, broadcast, creative tech), the **5-Venture Ecosystem** table/cards (`Blue Beat Productions`, `Airtight Audio`, `Blue Cat Collective`, `Fly Scruffy City`, `Simmer Down Central`), core disciplines, studio address/direct contact, and links to `/photography`, `/#audio-proof`, and `/contact`.

---

## 7. Decisions Made by Agent (For User Review)

- **Hero photo count & selection:** Cross-fade 4 wide landscape live-concert shots (311, Stick Figure, THA, Little Stranger) behind the obsidian vignette + WebGL canvas so mobile and desktop text contrast remains crisp.
- **Audio lineup completion:** Filled the 3rd new solo master slot with **`3AM & Barefoot`** (*Fragments* Final Master, clean human studio audio) alongside `Recline Your Vibe` and `F to the UNK` — giving a clean, balanced 10-track reel (`3` Sync & Funk, `4` Solo Masters, `3` Collaborations: *Decadence*, *Spill The Tea*, *Notion*).
- **Photography split:** Show 18 varied hero photos on `/` (so `/` stays fast and punchy) and all 43 photos on `/photography` with artist/shoot filters.
- **Web audio bitrate:** Transcode *Decadence* (WAV) and re-encode *Spill The Tea* (18.6 MB MP3) to 192 kbps stereo MP3 via local `ffmpeg` so every track streams instantaneously on mobile without buffering.

## 8. What's Left to the Builder

- Exact `.bb-*` CSS class names and responsive masonry/grid sizing added to `src/app/globals.css`.
- Exact 18-of-43 home grid selection (ensuring every artist/shoot is represented) and lightbox transition animation timings.
- Web Audio `AnalyserNode` FFT size, smoothing, and idle bar curves.
- Keeping `public/og-image.png` valid for social/SEO checks.

---

## 9. Verification Criteria

1. `npm run build` completes cleanly (Next.js static export + `scripts/prepare-hosting.mjs` producing HTML + Markdown for `/`, `/photography`, `/about`, `/contact`, `/privacy`, `404`).
2. `npm test` (`scripts/test-agent-readiness.mjs`) passes 100% locally including `/photography`, `0 missing CSS classes`, sequential headings, no-JS HTML & Markdown negotiation, JSON-LD, sitemap, `llms.txt`, and `/api/contact`.
3. Visual verification of the built site confirming crisp hero contrast, all 43 WebP photos loading cleanly, working lightbox, real audio playback + live canvas visualizer, and clickable venture links.
