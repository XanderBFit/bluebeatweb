'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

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

    const stars = Array.from({ length: 60 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.3,
      opacity: Math.random() * 0.6 + 0.2,
      speed: Math.random() * 0.08 + 0.02,
    }));

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.003;
      ctx.clearRect(0, 0, width, height);

      // Deep Background Fill
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, width, height);

      // Dynamic Nebula Glow Orbs
      ctx.globalCompositeOperation = 'screen';
      orbs.forEach((orb) => {
        const offsetX = Math.sin(time + orb.phase) * 80;
        const offsetY = Math.cos(time + orb.phase * 0.8) * 45;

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

      // Drifting Stardust
      ctx.globalCompositeOperation = 'source-over';
      stars.forEach((star) => {
        star.y -= star.speed;
        if (star.y < 0) star.y = height;

        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-[75vh] w-full flex items-center justify-center overflow-hidden border-y border-white/5">
      {/* Procedural Nebula Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Depth Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020617_90%)] z-0 pointer-events-none" />

      {/* Content Container */}
      <div ref={textRef} className="relative z-10 container mx-auto px-6 text-center max-w-5xl">
        <div
          className={`transition-all duration-[1500ms] ease-out transform ${
            isVisible ? 'opacity-100 blur-0 translate-y-0' : 'opacity-0 blur-md translate-y-10'
          }`}
        >
          <span className="text-[11px] font-mono tracking-[0.4em] uppercase text-cyan-400/80 mb-6 block">
            Studio Philosophy // The Creative Drift
          </span>

          <blockquote className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white tracking-tight">
            &ldquo;Creativity isn&apos;t linear.&nbsp;
            <br className="hidden md:block" />
            It <span className="text-cyan-400">drifts</span>,{' '}
            <span className="text-blue-400">collides</span>, and{' '}
            <span className="text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.4)]">
              resolves
            </span>
            .&rdquo;
          </blockquote>

          <div
            className={`mt-10 h-0.5 mx-auto bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent transition-all duration-1000 delay-500 ${
              isVisible ? 'w-48 opacity-100' : 'w-0 opacity-0'
            }`}
          />

          <p className="mt-6 text-xs sm:text-sm font-mono tracking-widest text-white/40 uppercase">
            — Alexander Blue • Blue Beat Productions
          </p>
        </div>
      </div>
    </section>
  );
}
