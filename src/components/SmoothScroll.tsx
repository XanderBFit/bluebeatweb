'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const navEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    const isReload = navEntries[0]?.type === 'reload';

    if (isReload && window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    const resetToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    };

    if (isReload || !window.location.hash) {
      resetToTop();
    }

    const onBeforeUnload = () => {
      window.scrollTo(0, 0);
    };
    window.addEventListener('beforeunload', onBeforeUnload);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => {
        window.removeEventListener('beforeunload', onBeforeUnload);
      };
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });
    lenisRef.current = lenis;

    if (isReload || !window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        lenis.scrollTo(0, { immediate: true });
      });
    }

    const handleScrollTop = () => {
      lenis.scrollTo(0, { duration: 1.0 });
    };
    window.addEventListener('bluebeat:scroll-top', handleScrollTop);

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('beforeunload', onBeforeUnload);
      window.removeEventListener('bluebeat:scroll-top', handleScrollTop);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset scroll to the top whenever navigating to a new route (e.g. / -> /about)
  useEffect(() => {
    if (typeof window === 'undefined' || window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    lenisRef.current?.scrollTo(0, { immediate: true });
    const rafId = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      lenisRef.current?.scrollTo(0, { immediate: true });
    });
    return () => cancelAnimationFrame(rafId);
  }, [pathname]);

  return <>{children}</>;
}
