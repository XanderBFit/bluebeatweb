'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function SignatureMoment() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (textRef.current) {
      observer.observe(textRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const orbs = [
      { x: Math.random() * width, y: Math.random() * height, r: 350, color: 'rgba(0, 240, 255, 0.12)', vx: 0.25, vy: 0.15, phase: 0 },
      { x: Math.random() * width, y: Math.random() * height, r: 450, color: 'rgba(59, 130, 246, 0.10)', vx: -0.18, vy: 0.22, phase: 2 },
      { x: Math.random() * width, y: Math.random() * height, r: 300, color: 'rgba(147, 51, 234, 0.08)', vx: 0.15, vy: -0.18, phase: 4 },
    ];

    let animationFrameId = 0;
    let time = 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep Background Fill
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, width, height);

      // Dynamic Nebula Glow Orbs
      ctx.globalCompositeOperation = 'screen';
      orbs.forEach((orb) => {
        const offsetX = prefersReducedMotion ? 0 : Math.sin(time + orb.phase) * 80;
        const offsetY = prefersReducedMotion ? 0 : Math.cos(time + orb.phase * 0.8) * 45;

        const x = (orb.x + offsetX + width) % (width + orb.r * 2) - orb.r;
        const y = (orb.y + offsetY + height) % (height + orb.r * 2) - orb.r;

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, orb.r);
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalCompositeOperation = 'source-over';
    };

    const render = () => {
      time += 0.003;
      renderFrame();
      animationFrameId = requestAnimationFrame(render);
    };

    if (prefersReducedMotion) {
      renderFrame();
    } else {
      render();
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      if (prefersReducedMotion) renderFrame();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      aria-label="Studio Philosophy"
      className="relative min-h-[60vh] w-full flex items-center justify-center overflow-hidden border-y border-white/5"
    >
      {/* Procedural Nebula Canvas */}
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none" />

      {/* Depth Vignette */}
      <div aria-hidden="true" className="absolute inset-0 bb-sig-vignette z-0 pointer-events-none" />

      {/* Content Container */}
      <div ref={textRef} className="relative z-10 container mx-auto px-6 text-center max-w-5xl">
        <div
          className={`transition-all duration-[1200ms] ease-out transform ${
            isVisible ? 'opacity-100 blur-0 translate-y-0' : 'opacity-0 blur-md translate-y-8'
          }`}
        >
          <span className="text-[11px] font-mono tracking-[0.4em] uppercase text-cyan-400/80 mb-6 block">
            STUDIO CREED // TACTILE SOUND
          </span>

          <blockquote className="font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-tight text-white tracking-tight">
            &ldquo;Sound is physical.&nbsp;
            <br className="hidden md:block" />
            Hit with <span className="text-cyan-400">analog weight</span>,{' '}
            <span className="text-blue-400">broadcast clarity</span>, and{' '}
            <span className="text-white bb-sig-glow">
              real human feel
            </span>
            .&rdquo;
          </blockquote>

          <div
            className={`mt-8 h-0.5 mx-auto bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent transition-all duration-1000 delay-300 ${
              isVisible ? 'w-48 opacity-100' : 'w-0 opacity-0'
            }`}
          />

          <p className="mt-5 text-xs sm:text-sm font-mono tracking-widest text-white/50 uppercase">
            — Alexander Blue • Knoxville&apos;s Award-Winning Studio • Blue Beat Productions
          </p>
        </div>
      </div>
    </section>
  );
}
