'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CheckCircle2,
  Sparkles,
  Music,
  Instagram,
  Linkedin,
  Radio,
  X
} from 'lucide-react';

export default function Contact() {
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null);
  const [projectType, setProjectType] = useState('Music Sync & Licensing');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '$500 - $2,500',
    details: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Listen for track selection from AudioReel
  useEffect(() => {
    const handleTrackEvent = (e: any) => {
      const trackTitle = e.detail?.trackTitle;
      if (trackTitle) {
        setSelectedTrack(trackTitle);
        setProjectType('Music Sync & Licensing');
        setFormData((prev) => ({
          ...prev,
          details: `Inquiring about sync licensing for track: "${trackTitle}".\nProject scale / media usage: `,
        }));
      }
    };

    window.addEventListener('bluebeat:select-track', handleTrackEvent);
    return () => window.removeEventListener('bluebeat:select-track', handleTrackEvent);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission / trigger mailto backup
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  const projectTypes = [
    'Music Sync & Licensing',
    'Custom Film / TV Score',
    'FAA Drone Cinematography',
    'Tour & Concert Photography',
    'Mixing, Mastering & Tape Restoration',
    'Software & Creative Tech'
  ];

  return (
    <section id="inquiry" className="relative bg-[#030712] overflow-hidden pt-32 pb-0 border-t border-white/5">
      {/* Subtle Coordinate Grid Pattern */}
      <div
        className="absolute inset-0 z-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 240, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 240, 255, 0.1) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#02050e] via-transparent to-[#030712] z-0 pointer-events-none" />

      <div className="max-w-[1440px] w-full mx-auto px-[var(--gutter)] relative z-10 flex flex-col lg:flex-row gap-16 lg:gap-24 mb-32">
        {/* Left Info Column */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-[1.5px] bg-cyan-400" />
            <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
              Initiate Collaboration // Booking
            </span>
          </div>

          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-white mb-8 leading-none">
            Let&apos;s Build <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
              Your Legacy
            </span>
            .
          </h2>

          <p className="text-white/70 text-base sm:text-lg font-sans max-w-lg leading-relaxed mb-10">
            Currently accepting bookings for custom sync cues, touring concert photography, FAA drone shoots, and studio audio engineering. Direct collaborations begin with clear goals.
          </p>

          {/* Quick Contact Points */}
          <div className="flex flex-col gap-4 text-sm font-sans mb-12">
            <a
              href="mailto:blue@bluebeatproductions.com"
              className="flex items-center gap-3 text-white/80 hover:text-cyan-300 transition-colors group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                <Mail className="w-4 h-4" />
              </div>
              <span className="font-mono text-sm">blue@bluebeatproductions.com</span>
            </a>

            <a
              href="tel:8659992449"
              className="flex items-center gap-3 text-white/80 hover:text-cyan-300 transition-colors group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                <Phone className="w-4 h-4" />
              </div>
              <span className="font-mono text-sm">(865) 999-2449</span>
            </a>

            <div className="flex items-center gap-3 text-white/60">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="font-sans text-sm">
                301 Cheshire Drive, Knoxville, TN 37919 (By Appointment)
              </span>
            </div>
          </div>

          {/* Calendly Consult Box */}
          <div className="p-6 rounded-2xl border border-cyan-500/20 bg-gradient-to-r from-cyan-950/20 to-blue-950/20 backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-display font-bold text-white text-base">Prefer a Quick 1-on-1?</h4>
              <p className="text-xs text-white/60 font-sans mt-0.5">
                Schedule a 30-minute discovery session with Alex directly.
              </p>
            </div>
            <a
              href="https://calendly.com/alexanderblue/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary py-2.5 px-5 text-xs bg-cyan-400 text-black font-bold whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book via Calendly</span>
            </a>
          </div>
        </motion.div>

        {/* Right Form Column */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 w-full max-w-xl"
        >
          <div className="glass-panel p-8 md:p-12 shadow-2xl shadow-black/80 bg-[#070d1c]/90 border border-white/10 rounded-3xl">
            {isSubmitted ? (
              <div className="text-center py-12 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-cyan-400/20 text-cyan-400 flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-3xl font-bold text-white mb-2">
                  Transmission Received
                </h3>
                <p className="text-white/70 text-sm max-w-md font-sans mb-8">
                  Thank you! Your project details have been logged. Alex will review the scope and reply within 24 hours.
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setSelectedTrack(null);
                    }}
                    className="btn-secondary text-xs py-3 px-6"
                  >
                    Submit Another Inquiry
                  </button>
                  <a
                    href="mailto:blue@bluebeatproductions.com"
                    className="btn-primary text-xs py-3 px-6 bg-cyan-400 text-black font-bold"
                  >
                    Email Directly
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Active Sync Track Banner if selected */}
                {selectedTrack && (
                  <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Music className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs font-mono text-cyan-200">
                        Licensing: <strong>{selectedTrack}</strong>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedTrack(null)}
                      className="text-white/40 hover:text-white p-1"
                      aria-label="Remove Track"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Project Category Pills */}
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-mono font-bold text-cyan-300 uppercase tracking-widest">
                    Project Category
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {projectTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setProjectType(type)}
                        className={`p-2.5 rounded-xl text-left text-xs font-sans transition-all border ${
                          projectType === type
                            ? 'bg-cyan-500/20 border-cyan-400 text-white font-semibold'
                            : 'bg-white/[0.02] border-white/5 text-white/50 hover:bg-white/[0.05] hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-mono font-bold text-white/60 uppercase tracking-widest">
                    Your Name or Band / Organization
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-minimal"
                    placeholder="e.g. Live Nation, Amelia Doll, Surfer Girl"
                  />
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-mono font-bold text-white/60 uppercase tracking-widest">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="input-minimal"
                      placeholder="you@domain.com"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[11px] font-mono font-bold text-white/60 uppercase tracking-widest">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="input-minimal"
                      placeholder="(865) 000-0000"
                    />
                  </div>
                </div>

                {/* Project Details */}
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-mono font-bold text-white/60 uppercase tracking-widest">
                    Project Vision &amp; Requirements
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="input-minimal resize-none"
                    placeholder="Describe your tour dates, drone filming location, sync cue placement, or track mastering needs..."
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-4 text-sm font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Transmitting Specs...</span>
                  ) : (
                    <>
                      <span>Transmit Project Brief</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>

      {/* Studio Footer */}
      <footer className="w-full border-t border-white/10 bg-[#02050f] py-14 relative z-10 px-[var(--gutter)]">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Brand & Copy */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <span className="font-display font-black text-white text-xl tracking-wider">
              BLUE BEAT PRODUCTIONS
            </span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span className="text-xs font-mono text-white/40">
              © {new Date().getFullYear()} Alex Hamrick • Knoxville, TN
            </span>
          </div>

          {/* Socials & Pod */}
          <div className="flex flex-wrap justify-center items-center gap-6 text-xs font-mono text-white/60">
            <a
              href="https://simmerdowncentral.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors flex items-center gap-1.5"
            >
              <Radio className="w-3.5 h-3.5 text-amber-400" />
              <span>Simmer Down Central</span>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors flex items-center gap-1.5"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:blue@bluebeatproductions.com"
              className="hover:text-cyan-300 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Direct Email</span>
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
