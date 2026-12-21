'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ArrowRight } from 'lucide-react';
import type { PhotoItem } from '@/data/photography';

interface PhotoLightboxProps {
  photos: PhotoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onBookShoot: (photo: PhotoItem) => void;
}

export default function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
  onBookShoot,
}: PhotoLightboxProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = isOpen ? photos[activeIndex] : null;
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || activeIndex === null || photos.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) {
        onNavigate((activeIndex + 1) % photos.length);
      } else {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    }
  };

  return (
    <AnimatePresence>
      {activePhoto && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="bb-lightbox-backdrop"
        >
          <motion.div
            initial={{ scale: 0.94, y: 16 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="bb-lightbox-shell"
          >
            <div
              className="bb-lightbox-stage"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
                    className="bb-lightbox-nav bb-lightbox-prev"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex + 1) % photos.length)}
                    className="bb-lightbox-nav bb-lightbox-next"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}

              <img
                src={activePhoto.fullSrc}
                alt={activePhoto.caption}
                width={activePhoto.width}
                height={activePhoto.height}
                className="bb-lightbox-img"
              />
            </div>

            <button
              type="button"
              onClick={onClose}
              className="bb-lightbox-close"
              aria-label="Close photo lightbox"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="bb-lightbox-bar">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
                    {activePhoto.shoot}
                  </span>
                  <span className="text-xs text-white/40 font-mono">
                    &bull; {activePhoto.location} &bull; {activePhoto.year}
                  </span>
                  <span className="bb-lightbox-counter">
                    {activeIndex + 1} / {photos.length}
                  </span>
                </div>
                <p className="font-display text-xl sm:text-2xl font-bold text-white">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-white/60 font-sans mt-1 max-w-2xl">
                  {activePhoto.caption}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onBookShoot(activePhoto)}
                className="bb-subpage-btn-primary"
              >
                <span>Book a Shoot Like This</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
