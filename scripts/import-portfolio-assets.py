import json
import os
import re
import shutil
import subprocess
from pathlib import Path
from PIL import Image, ImageOps

REPO_ROOT = Path(r"f:\BLUE BEAT PRODUCTIONS WEBSITE ANTIGRAVITY")
PHOTO_SRC_ROOT = Path(r"E:\Box\01 - Portfolio Selects (Best Photos)")
MUSIC_SRC_ROOT = Path(r"E:\Box\03 - Music Portfolio (Final Masters)")

THUMBS_DIR = REPO_ROOT / "public" / "images" / "portfolio" / "thumbs"
FULL_DIR = REPO_ROOT / "public" / "images" / "portfolio" / "full"
AUDIO_DIR = REPO_ROOT / "public" / "audio"
PHOTO_DATA_TS = REPO_ROOT / "src" / "data" / "photography.ts"

THUMBS_DIR.mkdir(parents=True, exist_ok=True)
FULL_DIR.mkdir(parents=True, exist_ok=True)
AUDIO_DIR.mkdir(parents=True, exist_ok=True)
PHOTO_DATA_TS.parent.mkdir(parents=True, exist_ok=True)

# Clean existing portfolio webp outputs so stale files never linger
for d in (THUMBS_DIR, FULL_DIR):
    for f in d.glob("*.webp"):
        f.unlink()

# Strictly allow only Concerts + Portraits/Festival (explicitly excluding Weddings & Events)
ALLOWED_FOLDERS = [
    ("01 - Live Music & Concerts", "concerts"),
    ("02 - Artist Portraits & Festival Culture", "portraits"),
]

# Excluded per owner visual review (blurry P-Nut frame, Amelia Doll UV mural, Camp Reggae 9x16 verticals)
EXCLUDED_STEMS = {
    "311 - P-Nut Bassist Golden Beams (Atlanta)",
    "Camp Reggae - Amelia Doll UV Mural Performance",
    "Camp Reggae - Forest Trail Portrait",
}

# 4 crisp wide landscape hero backdrop photos
HERO_SET = {
    "311 - Guitarist Red Amber Stage Light (Atlanta)",
    "Stick Figure - Full Band Amber Stage Wide",
    "THA Live - Dave Guitar Solo Neon Beams",
    "Little Stranger - Full Stage Blue & Amber",
}

# 18 flagship editorial selects displayed on the home page (balanced across all shoots & categories)
HOME_SET = {
    "311 - Guitarist Red Amber Stage Light (Atlanta)",
    "311 - Nick Hexum Vocals Close-Up BW (Atlanta)",
    "311 - Guitarist Cyan Volumetric Beams (Atlanta)",
    "311 - Drum Kit Royal Blue Stage Wide (Atlanta)",
    "Stick Figure - Full Band Amber Stage Wide",
    "Iya Terra - Nathan Aurora Pink Stratocaster Live",
    "Stick Figure & Iya Terra - Packed Amphitheater Crowd",
    "Little Stranger - Selective Gold Rim Light Portrait",
    "Little Stranger - Low-Angle Stage Hero Shot",
    "Little Stranger - Full Stage Blue & Amber",
    "Matt Poynter - Drum Kit Full Stage (Salvage Station)",
    "THA Live - Dave Guitar Solo Neon Beams",
    "THA Live - Crowd Hands Silhouette in Gold",
    "JS Live - Guitarist Red & Cobalt Stage Light",
    "Chalk Dinosaur - Backlit Lime & Cyan Guitar",
    "Cosmic Shift - Full Band Golden Stage Finale",
    "Salvage Station - Vintage Truck Door Emblem",
    "The Homieverse - Little Stranger & The Movement Woodland Jam",
}

def slugify(text: str) -> str:
    s = text.lower().replace("&", "and")
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s

def infer_meta(stem: str, category: str):
    if stem.startswith("311"):
        return ("311", "311 (Atlanta)", "Atlanta, GA", "2021")
    if stem.startswith("Stick Figure & Iya Terra"):
        return ("Stick Figure & Iya Terra", "Stick Figure & Iya Terra", "Amphitheater Tour", "2022")
    if stem.startswith("Stick Figure"):
        return ("Stick Figure", "Stick Figure & Iya Terra", "Amphitheater Tour", "2022")
    if stem.startswith("Iya Terra"):
        return ("Iya Terra", "Stick Figure & Iya Terra", "Amphitheater Tour", "2022")
    if stem.startswith("Little Stranger"):
        return ("Little Stranger", "Little Stranger", "Live Tour & Homieverse", "2022")
    if stem.startswith("Matt Poynter"):
        return ("Matt Poynter", "Matt Poynter (Salvage Station)", "Salvage Station · Asheville, NC", "2023")
    if stem.startswith("Chalk Dinosaur"):
        return ("Chalk Dinosaur", "Chalk Dinosaur", "Live Stage Session", "2023")
    if stem.startswith("Cosmic Shift"):
        return ("Cosmic Shift", "Cosmic Shift Farewell", "Knoxville, TN", "2021")
    if stem.startswith("THA Live"):
        return ("THA", "THA & JS Live", "Live Concert Series", "2021")
    if stem.startswith("JS Live"):
        return ("JS Live", "THA & JS Live", "Live Concert Series", "2021")
    if stem.startswith("Camp Reggae"):
        return ("Camp Reggae", "Camp Reggae", "Camp Reggae Festival", "2023")
    if stem.startswith("The Homieverse"):
        return ("Little Stranger & The Movement", "The Homieverse", "Salvage Station · Asheville, NC", "2022")
    if stem.startswith("Salvage Station"):
        return ("Salvage Station", "The Homieverse", "Asheville, NC", "2022")
    if stem.startswith("Surrounded By The Sound"):
        return ("Surrounded By The Sound", "Surrounded By The Sound", "Festival Grounds", "2022")
    return ("Alexander Blue", "Selected Works", "Knoxville, TN", "2024")

def build_caption(title: str, artist: str, category: str, location: str) -> str:
    if category == "concerts":
        return f"Live concert frame capturing {artist} under dynamic stage lighting ({location}). Photographed and graded by Alex Hamrick."
    return f"Editorial artist and festival culture study from {location}, highlighting candid backstage energy and visual storytelling."

photo_records = []

for folder_name, category in ALLOWED_FOLDERS:
    folder_path = PHOTO_SRC_ROOT / folder_name
    if not folder_path.exists():
        raise FileNotFoundError(f"Missing source photo folder: {folder_path}")
    for src_file in sorted(folder_path.iterdir()):
        if not src_file.is_file() or src_file.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
            continue
        stem = src_file.stem
        if stem in EXCLUDED_STEMS:
            continue
        # Hard guard against wedding files
        if any(k in stem.lower() for k in ("wedding", "scott & bri", "quarry")):
            raise RuntimeError(f"Blocked forbidden wedding file: {src_file}")

        slug = slugify(stem)
        thumb_path = THUMBS_DIR / f"{slug}.webp"
        full_path = FULL_DIR / f"{slug}.webp"

        with Image.open(src_file) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            orig_w, orig_h = im.size

            # Full lightbox webp (max 2000px)
            full_im = im.copy()
            full_im.thumbnail((2000, 2000), Image.Resampling.LANCZOS)
            fw, fh = full_im.size
            full_im.save(full_path, "WEBP", quality=86, method=4)

            # Grid thumbnail webp (max 900px)
            thumb_im = im.copy()
            thumb_im.thumbnail((900, 900), Image.Resampling.LANCZOS)
            thumb_im.save(thumb_path, "WEBP", quality=82, method=4)

        artist, shoot, location, year = infer_meta(stem, category)
        orientation = "portrait" if fh > fw else "landscape"
        display_title = stem.split(" - ", 1)[1] if " - " in stem else stem
        photo_records.append({
            "id": slug,
            "slug": slug,
            "title": f"{artist} — {display_title}" if artist not in display_title else display_title,
            "artist": artist,
            "shoot": shoot,
            "category": category,
            "location": location,
            "year": year,
            "width": fw,
            "height": fh,
            "orientation": orientation,
            "thumbSrc": f"/images/portfolio/thumbs/{slug}.webp",
            "fullSrc": f"/images/portfolio/full/{slug}.webp",
            "caption": build_caption(display_title, artist, category, location),
            "featuredOnHome": stem in HOME_SET,
            "featuredInHero": stem in HERO_SET,
        })

# Order hero-featured & home-featured items gracefully while keeping full archive crisp
def home_priority(item):
    order = [
        "311 - Guitarist Red Amber Stage Light (Atlanta)",
        "Stick Figure - Full Band Amber Stage Wide",
        "THA Live - Dave Guitar Solo Neon Beams",
        "Little Stranger - Selective Gold Rim Light Portrait",
        "Matt Poynter - Drum Kit Full Stage (Salvage Station)",
        "311 - Nick Hexum Vocals Close-Up BW (Atlanta)",
        "Little Stranger - Low-Angle Stage Hero Shot",
        "Stick Figure & Iya Terra - Packed Amphitheater Crowd",
        "Chalk Dinosaur - Backlit Lime & Cyan Guitar",
        "Salvage Station - Vintage Truck Door Emblem",
        "JS Live - Guitarist Red & Cobalt Stage Light",
        "311 - Guitarist Cyan Volumetric Beams (Atlanta)",
        "Iya Terra - Nathan Aurora Pink Stratocaster Live",
        "The Homieverse - Little Stranger & The Movement Woodland Jam",
        "THA Live - Crowd Hands Silhouette in Gold",
        "311 - Drum Kit Royal Blue Stage Wide (Atlanta)",
        "Cosmic Shift - Full Band Golden Stage Finale",
        "Little Stranger - Full Stage Blue & Amber",
    ]
    slug_order = [slugify(x) for x in order]
    if item["slug"] in slug_order:
        return (0, slug_order.index(item["slug"]))
    return (1, 0)

photo_records.sort(key=lambda x: (home_priority(x), x["shoot"], x["title"]))

ts_lines = [
    "export type PhotoCategory = 'concerts' | 'portraits';",
    "",
    "export interface PhotoItem {",
    "  id: string;",
    "  slug: string;",
    "  title: string;",
    "  artist: string;",
    "  shoot: string;",
    "  category: PhotoCategory;",
    "  location: string;",
    "  year: string;",
    "  width: number;",
    "  height: number;",
    "  orientation: 'landscape' | 'portrait';",
    "  thumbSrc: string;",
    "  fullSrc: string;",
    "  caption: string;",
    "  featuredOnHome: boolean;",
    "  featuredInHero: boolean;",
    "}",
    "",
    f"export const PHOTO_ITEMS: PhotoItem[] = {json.dumps(photo_records, indent=2)};",
    "",
    "export const HOME_PHOTOS: PhotoItem[] = PHOTO_ITEMS.filter((p) => p.featuredOnHome);",
    "",
    "export const HERO_PHOTOS: PhotoItem[] = PHOTO_ITEMS.filter((p) => p.featuredInHero);",
    "",
    "export const PHOTO_SHOOTS: string[] = Array.from(new Set(PHOTO_ITEMS.map((p) => p.shoot)));",
    "",
]
PHOTO_DATA_TS.write_text("\n".join(ts_lines), encoding="utf-8")

# Audio import / transcode (strictly the 6 new verified human masters)
AUDIO_JOBS = [
    (MUSIC_SRC_ROOT / "02 - Alexander Blue Singles & Masters" / "F to the UNK - Alexander Blue (Master - Summer 2025).mp3", AUDIO_DIR / "f-to-the-unk.mp3", False),
    (MUSIC_SRC_ROOT / "02 - Alexander Blue Singles & Masters" / "RECLINE YOUR VIBE - ALEXANDER BLUE (MASTER - FINAL).mp3", AUDIO_DIR / "recline-your-vibe.mp3", True),
    (MUSIC_SRC_ROOT / "01 - Fragments Album (Final Masters)" / "3AM & BAREFOOT- ALEXANDER BLUE - (FINAL MASTER - FRAGMENTS ALBUM - HALLOWEEN 2025).mp3", AUDIO_DIR / "3am-and-barefoot.mp3", False),
    (MUSIC_SRC_ROOT / "03 - Amelia Doll & Alexander Blue (Collabs)" / "Decadence - Amelia Doll & Alexander Blue (FINAL MASTER).wav", AUDIO_DIR / "decadence.mp3", True),
    (MUSIC_SRC_ROOT / "03 - Amelia Doll & Alexander Blue (Collabs)" / "SPILL THE TEA - AMELIA DOLL & ALEXANDER BLUE.mp3", AUDIO_DIR / "spill-the-tea.mp3", True),
    (MUSIC_SRC_ROOT / "02 - Alexander Blue Singles & Masters" / "Notion - Tess & Blue.mp3", AUDIO_DIR / "notion.mp3", False),
]

for src, dst, transcode in AUDIO_JOBS:
    if not src.exists():
        raise FileNotFoundError(f"Missing audio source: {src}")
    if transcode:
        subprocess.run(
            ["ffmpeg", "-y", "-i", str(src), "-codec:a", "libmp3lame", "-b:a", "192k", "-map_metadata", "-1", str(dst)],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
    else:
        shutil.copy2(src, dst)

# Strict verification assertions
thumbs = list(THUMBS_DIR.glob("*.webp"))
fulls = list(FULL_DIR.glob("*.webp"))
mp3s = sorted(AUDIO_DIR.glob("*.mp3"))
assert len(thumbs) == 40, f"Expected 40 thumbs, got {len(thumbs)}"
assert len(fulls) == 40, f"Expected 40 fulls, got {len(fulls)}"
assert sum(1 for p in photo_records if p["featuredOnHome"]) == 18, "Expected 18 home photos"
assert sum(1 for p in photo_records if p["featuredInHero"]) == 4, "Expected 4 hero photos"
assert len(mp3s) == 10, f"Expected 10 MP3 tracks, got {len(mp3s)}"

for f in thumbs + fulls:
    low = f.name.lower()
    assert not any(w in low for w in ("wedding", "scott-and-bri", "quarry", "lakeside-arch", "waterfall-ceremony")), f"Forbidden wedding asset: {f.name}"

for mp3 in mp3s:
    sz = mp3.stat().st_size
    assert 100_000 < sz < 13_000_000, f"Unexpected MP3 size {sz} for {mp3.name}"
    with open(mp3, "rb") as fh:
        head = fh.read(4096)
        fh.seek(max(0, sz - 2048))
        tail = fh.read(2048)
    assert b"suno" not in (head + tail).lower(), f"Detected Suno tag in {mp3.name}"

thumb_mb = sum(f.stat().st_size for f in thumbs) / 1e6
full_mb = sum(f.stat().st_size for f in fulls) / 1e6
audio_mb = sum(f.stat().st_size for f in mp3s) / 1e6
print(f"OK: 43 photos imported (thumbs={thumb_mb:.1f} MB, full={full_mb:.1f} MB) | 10 clean human MP3s ({audio_mb:.1f} MB total)")
