'use client';

import { useCallback, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { PHOTO_ITEMS, PHOTO_SHOOTS, type PhotoCategory, type PhotoItem } from '@/data/photography';
import PhotoLightbox from './PhotoLightbox';

type ArchiveFilter = 'all' | PhotoCategory;

export default function PhotographyArchive() {
  const router = useRouter();
  const [categoryFilter, setCategoryFilter] = useState<ArchiveFilter>('all');
  const [shootFilter, setShootFilter] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const concertsCount = PHOTO_ITEMS.filter((p) => p.category === 'concerts').length;
  const portraitsCount = PHOTO_ITEMS.filter((p) => p.category === 'portraits').length;

  const filteredPhotos = PHOTO_ITEMS.filter((photo) => {
    const catOk = categoryFilter === 'all' || photo.category === categoryFilter;
    const shootOk = shootFilter === 'all' || photo.shoot === shootFilter;
    return catOk && shootOk;
  });

  const resetCarousel = () => {
    setCarouselIndex(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const syncCarouselIndex = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('[data-carousel-card="true"]');
    if (!cards.length) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Number.POSITIVE_INFINITY;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    setCarouselIndex(closestIdx);
  }, []);

  const scrollToCard = useCallback(
    (nextIdx: number) => {
      const el = carouselRef.current;
      if (!el || filteredPhotos.length === 0) return;
      const bounded = (nextIdx + filteredPhotos.length) % filteredPhotos.length;
      const cards = el.querySelectorAll<HTMLElement>('[data-carousel-card="true"]');
      const target = cards[bounded];
      if (target) {
        const left = target.offsetLeft - (el.clientWidth - target.offsetWidth) / 2;
        el.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }
      setCarouselIndex(bounded);
    },
    [filteredPhotos.length]
  );

  const activePhotoForHud = filteredPhotos[carouselIndex] ?? filteredPhotos[0];
  const progressPct =
    filteredPhotos.length > 0 ? ((carouselIndex + 1) / filteredPhotos.length) * 100 : 100;

  const handleBookShoot = (photo: PhotoItem) => {
    setLightboxIndex(null);
    router.push(`/contact?ref=${encodeURIComponent(photo.title)}`);
  };

  return (
    <section aria-labelledby="archive-grid-heading">
      <h2 id="archive-grid-heading" className="bb-subpage-h2">
        Curated Touring, Concert &amp; Portrait Collection ({filteredPhotos.length} Shown)
      </h2>

      <div className="flex flex-col gap-4">
        <div className="bb-filter-row" role="group" aria-label="Filter archive by category">
          {(
            [
              { id: 'all', label: `All Works (${PHOTO_ITEMS.length})` },
              { id: 'concerts', label: `Live Music & Concerts (${concertsCount})` },
              { id: 'portraits', label: `Portraits & Festival Culture (${portraitsCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={categoryFilter === tab.id}
              onClick={() => {
                setCategoryFilter(tab.id);
                setShootFilter('all');
                setLightboxIndex(null);
                resetCarousel();
              }}
              className={`bb-filter-pill ${categoryFilter === tab.id ? 'bb-filter-pill-active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bb-filter-row" role="group" aria-label="Filter archive by artist or shoot">
          <button
            type="button"
            aria-pressed={shootFilter === 'all'}
            onClick={() => {
              setShootFilter('all');
              setLightboxIndex(null);
              resetCarousel();
            }}
            className={`bb-shoot-chip ${shootFilter === 'all' ? 'bb-shoot-chip-active' : ''}`}
          >
            All Shoots
          </button>
          {PHOTO_SHOOTS.map((shoot) => (
            <button
              key={shoot}
              type="button"
              aria-pressed={shootFilter === shoot}
              onClick={() => {
                setShootFilter(shoot);
                setCategoryFilter('all');
                setLightboxIndex(null);
                resetCarousel();
              }}
              className={`bb-shoot-chip ${shootFilter === shoot ? 'bb-shoot-chip-active' : ''}`}
            >
              {shoot}
            </button>
          ))}
        </div>
      </div>

      <div className="bb-carousel-wrap">
        <div
          ref={carouselRef}
          onScroll={syncCarouselIndex}
          className="bb-photo-archive-grid"
          aria-label="Photography archive carousel and grid"
        >
          {filteredPhotos.map((photo, idx) => (
            <article
              key={photo.id}
              data-carousel-card="true"
              onClick={() => setLightboxIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxIndex(idx);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View ${photo.title} in lightbox`}
              className="bb-photo-archive-card"
            >
              <img
                src={photo.thumbSrc}
                alt={photo.caption}
                width={photo.width}
                height={photo.height}
                loading={idx < 3 ? 'eager' : 'lazy'}
                className="bb-photo-archive-img"
              />
              <div className="bb-photo-overlay">
                <div className="bb-photo-meta">
                  <span className="bb-photo-badge">{photo.shoot}</span>
                  <span className="p-2 rounded-full bg-white/10 backdrop-blur-md text-white">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="bb-photo-title">{photo.title}</h3>
                <p className="bb-photo-sub">
                  {photo.location} &bull; {photo.year}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="bb-carousel-hud" aria-label="Archive carousel navigation controls">
          <div className="bb-carousel-meta">
            <div className="bb-carousel-counter">
              <span className="bb-carousel-num">
                {String(carouselIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredPhotos.length).padStart(2, '0')}
              </span>
              {activePhotoForHud && (
                <span className="bb-carousel-hint">
                  {activePhotoForHud.shoot} &middot; Swipe or tap
                </span>
              )}
            </div>
            <div className="bb-carousel-track" aria-hidden="true">
              <span className="bb-carousel-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>

          <div className="bb-carousel-btns">
            <button
              type="button"
              onClick={() => scrollToCard(carouselIndex - 1)}
              className="bb-carousel-btn"
              aria-label="Previous photograph"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(carouselIndex + 1)}
              className="bb-carousel-btn"
              aria-label="Next photograph"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <PhotoLightbox
        photos={filteredPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
        onBookShoot={handleBookShoot}
      />
    </section>
  );
}
