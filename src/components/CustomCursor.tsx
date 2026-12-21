'use client';

import { useEffect, useRef, useState } from 'react';

interface ClickIndent {
  id: number;
  x: number;
  y: number;
  tiltX: number;
  tiltY: number;
}

export default function CustomCursor() {
  const [indents, setIndents] = useState<ClickIndent[]>([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;

      const x = e.clientX;
      const y = e.clientY;
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);

      // Subtle 3D perspective tilt angled toward the center of the viewport
      const tiltY = ((x / vw) - 0.5) * 26;
      const tiltX = -((y / vh) - 0.5) * 26;

      const id = nextIdRef.current++;
      setIndents((prev) => [...prev.slice(-4), { id, x, y, tiltX, tiltY }]);

      // Briefly depress any interactive card/button/link under the pointer in 3D Z-space
      const target = e.target as HTMLElement | null;
      const pressable = target?.closest(
        'button, a, .bb-dope-card, .bb-venture-card, .bb-pillar-card, .bb-photo-slide-card, .bb-photo-archive-card, .bb-music-row'
      ) as HTMLElement | null;

      if (pressable && !pressable.closest('.bb-dock-anchor')) {
        pressable.classList.remove('bb-surface-3d-push');
        void pressable.offsetWidth;
        pressable.classList.add('bb-surface-3d-push');
        const cleanSurface = window.setTimeout(() => {
          pressable.classList.remove('bb-surface-3d-push');
        }, 360);
        timersRef.current.push(cleanSurface);
      }

      const removeTimer = window.setTimeout(() => {
        setIndents((prev) => prev.filter((item) => item.id !== id));
      }, 620);
      timersRef.current.push(removeTimer);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  if (indents.length === 0) return null;

  return (
    <div className="bb-click-depth-layer" aria-hidden="true">
      {indents.map((item) => (
        <div
          key={item.id}
          className="bb-click-depth-anchor"
          style={
            {
              left: `${item.x}px`,
              top: `${item.y}px`,
              '--bb-tilt-x': `${item.tiltX.toFixed(2)}deg`,
              '--bb-tilt-y': `${item.tiltY.toFixed(2)}deg`,
            } as React.CSSProperties
          }
        >
          <span className="bb-click-depth-well" />
          <span className="bb-click-depth-ring-inner" />
          <span className="bb-click-depth-ring-outer" />
        </div>
      ))}
    </div>
  );
}
