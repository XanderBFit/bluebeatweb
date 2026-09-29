'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { ArrowDown, Play, Sparkles, Award } from 'lucide-react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Starfield and subtle drifting cosmic particle engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const starCount = Math.floor(Math.min(window.innerWidth / 12, 100));
    const stars: {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      pulseSpeed: number;
    }[] = [];

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.6 + 0.4,
        speedX: (Math.random() - 0.5) * 0.18,
        speedY: (Math.random() - 0.5) * 0.18,
        opacity: Math.random() * 0.7 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.005,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.speedX;
        s.y += s.speedY;

        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        s.opacity += Math.sin(Date.now() * s.pulseSpeed) * 0.005;
        const clampedOpacity = Math.max(0.1, Math.min(0.9, s.opacity));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(215, 235, 255, ${clampedOpacity})`;
        ctx.shadowBlur = s.size > 1 ? 6 : 0;
        ctx.shadowColor = 'rgba(0, 240, 255, 0.6)';
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#030712] flex items-center justify-center pt-24 pb-16">
      {/* Interactive Starlight Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Atmospheric Radial Nebula Glows */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.25, 0.4, 0.25],
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="glow-orb w-[65vw] h-[65vw] top-[-25%] left-[-15%] bg-blue-600/30 blur-[130px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.15, 0.35, 0.15],
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear', delay: 3 }}
          className="glow-orb w-[55vw] h-[55vw] bottom-[-20%] right-[-15%] bg-cyan-500/25 blur-[140px]"
        />
        {/* Subtle warm center core */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[45vh] bg-indigo-950/20 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030712]/60 to-[#030712]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl px-[var(--gutter)] text-center flex flex-col items-center">
        {/* Top Recognition Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="px-5 py-2 rounded-full border border-cyan-500/30 bg-cyan-950/20 backdrop-blur-xl mb-8 flex items-center gap-2.5 shadow-lg shadow-cyan-500/10"
        >
          <Award className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-[11px] font-sans font-semibold tracking-wider text-cyan-200 uppercase">
            Blank News 2026 Knoxville&apos;s Finest Winner • #1 Best DJ &amp; #1 Best Podcast
          </span>
        </motion.div>

        {/* Master Headline */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <h1 className="font-display text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-black leading-none tracking-tight text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.15)]">
            BLUE BEAT
          </h1>
          <span className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-widest text-cyan-400/90 uppercase -mt-2 md:-mt-4">
            PRODUCTIONS
          </span>
        </motion.div>

        {/* Tagline & Philosophical Ethos */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex flex-col items-center"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent to-cyan-400" />
            <p className="font-mono text-xs sm:text-sm tracking-[0.25em] md:tracking-[0.35em] text-cyan-300 font-medium uppercase">
              Architect of Sound, Sight &amp; Systems
            </p>
            <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-l from-transparent to-cyan-400" />
          </div>

          <p className="font-sans text-base sm:text-lg md:text-xl text-white/70 max-w-3xl leading-relaxed">
            Founded by <span className="text-white font-semibold">Alex Hamrick</span> in Knoxville, TN. Fusing 30+ years of classical piano &amp; sync scoring with FAA Part 107 aerial cinematography, high-contrast tour photography, and custom software.
          </p>

          <p className="text-xs sm:text-sm font-mono tracking-widest text-white/40 uppercase mt-3">
            Cinematic Vision • Cosmic Imagination • Knoxville Roots
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#music"
            className="btn-primary bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] px-8 py-4 rounded-full flex items-center gap-3 transition-all"
          >
            <Play className="w-4 h-4 fill-black" />
            <span>Master Audio Reel</span>
          </a>

          <a
            href="#portfolio"
            className="btn-secondary px-8 py-4 rounded-full flex items-center gap-2"
          >
            <span>Visual Media</span>
          </a>

          <a
            href="https://calendly.com/alexanderblue/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full border border-amber-400/40 text-amber-300 hover:bg-amber-400/10 font-sans text-sm font-semibold transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Book Studio Call</span>
          </a>
        </motion.div>
      </div>

      {/* Ambient Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20 pointer-events-none"
      >
        <span className="font-mono text-[9px] tracking-[0.3em] text-white/40 uppercase">
          Explore Universe
        </span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 bg-cyan-400 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
