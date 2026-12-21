'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CheckCircle2,
  Music,
  UploadCloud,
  Radio,
  X,
} from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

interface ContactProps {
  isStandalonePage?: boolean;
}

const PROJECT_TYPES = [
  'Mixing & Production',
  'Mastering ($75/Track)',
  'Concert & Artist Photography',
  'Sync Licensing & Session Keys',
  'Creative Direction / Hiring Inquiry',
];

export default function Contact({ isStandalonePage = false }: ContactProps) {
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null);
  const [projectType, setProjectType] = useState('Mastering ($75/Track)');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    stemLink: '',
    details: '',
    company: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    // Support ?ref=<photo-title> when coming from /photography lightbox
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const photoRef = params.get('ref');
      if (photoRef) {
        queueMicrotask(() => {
          if (cancelled) return;
          setProjectType('Concert & Artist Photography');
          setFormData((prev) => ({
            ...prev,
            details: `Inquiring about photography/visual coverage inspired by "${photoRef}".\nEvent date / location / scope: `,
          }));
        });
      }
    }

    const handleTrackEvent = (e: CustomEvent<{ trackTitle?: string }>) => {
      const trackTitle = e.detail?.trackTitle;
      if (trackTitle) {
        setSelectedTrack(trackTitle);
        setProjectType('Mastering ($75/Track)');
        setFormData((prev) => ({
          ...prev,
          details: `Inquiring about production, mixing/mastering, or sync with reference to: "${trackTitle}".\nProject notes / target turnaround: `,
        }));
      }
    };

    const handleServiceEvent = (e: CustomEvent<{ serviceName?: string; note?: string }>) => {
      const serviceName = e.detail?.serviceName;
      if (serviceName) {
        const match = PROJECT_TYPES.find((p) =>
          p.toLowerCase().includes(serviceName.toLowerCase()) ||
          serviceName.toLowerCase().includes(p.toLowerCase())
        );
        if (match) {
          setProjectType(match);
        }
      }
      if (e.detail?.note) {
        setFormData((prev) => ({ ...prev, details: e.detail.note || prev.details }));
      }
    };

    window.addEventListener('bluebeat:select-track', handleTrackEvent as EventListener);
    window.addEventListener('bluebeat:select-service', handleServiceEvent as EventListener);

    return () => {
      cancelled = true;
      window.removeEventListener('bluebeat:select-track', handleTrackEvent as EventListener);
      window.removeEventListener('bluebeat:select-service', handleServiceEvent as EventListener);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          stemLink: formData.stemLink,
          details: formData.details,
          projectType,
          selectedTrack,
          company: formData.company,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        throw new Error(
          data.error || 'Unable to send inquiry right now. Please email blue@bluebeatproductions.com.'
        );
      }

      trackEvent('generate_lead', {
        event_category: 'conversion',
        service_category: projectType,
        has_stem_link: Boolean(formData.stemLink),
        page_type: isStandalonePage ? 'contact_page' : 'home_section',
      });
      setIsSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to send inquiry right now. Please email blue@bluebeatproductions.com.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const HeadingTag = isStandalonePage ? 'h1' : 'h2';
  const CardHeadingTag = isStandalonePage ? 'h2' : 'h3';

  return (
    <section
      id="contact-cta"
      aria-labelledby="contact-heading"
      className="relative bg-[#02050f] overflow-hidden pt-28 pb-0 border-t border-white/5"
    >
      <div id="inquiry" className="absolute -top-10" />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#01030a] via-transparent to-[#02050f] z-0 pointer-events-none"
      />

      <div className="max-w-[1440px] w-full mx-auto px-[var(--gutter)] relative z-10 flex flex-col lg:flex-row gap-12 lg:gap-20 mb-28">
        {/* Left Info Column */}
        <div className="flex-1">
          {isStandalonePage && (
            <nav aria-label="Breadcrumb" className="bb-subpage-breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Contact &amp; Booking</span>
            </nav>
          )}
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-[2px] bg-cyan-400" aria-hidden="true" />
            <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
              Direct Access // Clients, Bands &amp; Hiring Teams
            </span>
          </div>

          <HeadingTag
            id="contact-heading"
            className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white mb-6 leading-tight"
          >
            Let&apos;s Build Something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
              Unforgettable.
            </span>
          </HeadingTag>

          <p className="text-white/70 text-base sm:text-lg font-sans max-w-lg leading-relaxed mb-8">
            Send WAV stems for mixing or $75 mastering, book live concert or artist photography, license one-stop ASCAP sync, or reach out directly about creative direction and full-time/contract roles.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            <div className="bb-dope-card bb-dope-card-compact bb-dope-cyan">
              <div className="bb-dope-topline" aria-hidden="true" />
              <div className="bb-dope-compact-row">
                <div className="bb-custom-art-frame bb-custom-art-frame-sm">
                  <img
                    src="/images/badges/studio-console.webp"
                    alt="Studio console mastering turnaround badge"
                    width={200}
                    height={200}
                    className="bb-custom-art-img"
                  />
                </div>
                <div>
                  <CardHeadingTag className="text-xs font-mono font-bold text-white uppercase">
                    Fast Turnaround
                  </CardHeadingTag>
                  <p className="text-xs text-white/60 font-sans mt-0.5">
                    48-hr audio masters, rapid graded photo galleries, and same-day response.
                  </p>
                </div>
              </div>
            </div>

            <div className="bb-dope-card bb-dope-card-compact bb-dope-cobalt">
              <div className="bb-dope-topline" aria-hidden="true" />
              <div className="bb-dope-compact-row">
                <div className="bb-custom-art-frame bb-custom-art-frame-sm">
                  <img
                    src="/images/badges/brand-orb.webp"
                    alt="Blue Beat Productions founder direct access badge"
                    width={200}
                    height={200}
                    className="bb-custom-art-img"
                  />
                </div>
                <div>
                  <CardHeadingTag className="text-xs font-mono font-bold text-white uppercase">
                    Direct With Alexander Blue
                  </CardHeadingTag>
                  <p className="text-xs text-white/60 font-sans mt-0.5">
                    No middlemen—every mix, shoot, sync cue, and tech build runs directly through the founder.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3.5 text-sm font-sans mb-10">
            <a
              href="mailto:blue@bluebeatproductions.com"
              onClick={() => trackEvent('contact_email_click', { location: 'contact' })}
              className="flex items-center gap-3 text-white/80 hover:text-cyan-300 transition-colors group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="font-mono text-sm">blue@bluebeatproductions.com</span>
            </a>

            <a
              href="tel:+18659992449"
              onClick={() => trackEvent('contact_phone_click', { location: 'contact' })}
              className="flex items-center gap-3 text-white/80 hover:text-cyan-300 transition-colors group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="font-mono text-sm">(865) 999-2449</span>
            </a>

            <div className="flex items-center gap-3 text-white/60">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="font-sans text-sm">
                301 Cheshire Dr NW #110, Knoxville, TN 37919 (Remote &amp; Touring Worldwide)
              </span>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/30 to-blue-950/30 backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardHeadingTag className="font-display font-bold text-white text-base">
                Prefer a Quick Call or Interview?
              </CardHeadingTag>
              <p className="text-xs text-white/60 font-sans mt-0.5">
                Grab a Google Meet video call slot straight on Alexander Blue&apos;s calendar.
              </p>
            </div>
            <a
              href="https://calendar.app.google/SgTtTgjjYob5RnHUA"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('consultation_booking_click', { location: 'contact' })}
              className="py-2.5 px-5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-bold text-xs flex items-center gap-2 transition-all whitespace-nowrap cursor-pointer shadow-lg shadow-cyan-400/20"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Book Video Call</span>
            </a>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="flex-1 w-full max-w-xl">
          <div className="p-6 sm:p-10 shadow-2xl shadow-black/80 bg-[#070d1c]/90 border border-white/10 rounded-3xl">
            {isSubmitted ? (
              <div className="text-center py-12 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-cyan-400/20 text-cyan-400 flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <CardHeadingTag className="font-display text-3xl font-bold text-white mb-2">
                  Brief Received
                </CardHeadingTag>
                <p className="text-white/70 text-sm max-w-md font-sans mb-8">
                  Thank you! Your project specs or hiring inquiry has been logged. Alexander Blue will review and reply directly within 24 hours.
                </p>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setSelectedTrack(null);
                    }}
                    className="py-3 px-6 rounded-xl bg-white/10 text-white hover:bg-white/20 text-xs font-semibold"
                  >
                    Submit Another Inquiry
                  </button>
                  <a
                    href="mailto:blue@bluebeatproductions.com"
                    className="py-3 px-6 rounded-xl bg-cyan-400 text-black text-xs font-bold hover:bg-cyan-300"
                  >
                    Email Directly
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <input
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="hidden"
                />

                {selectedTrack && (
                  <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Music className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                      <span className="text-xs font-mono text-cyan-200">
                        Reference Sound: <strong>{selectedTrack}</strong>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedTrack(null)}
                      className="text-white/40 hover:text-white p-1"
                      aria-label="Remove Reference"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <span
                    id="service-selector-label"
                    className="text-[11px] font-mono font-bold text-cyan-300 uppercase tracking-widest"
                  >
                    What Are We Working On?
                  </span>
                  <div
                    role="group"
                    aria-labelledby="service-selector-label"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={projectType === type}
                        onClick={() => setProjectType(type)}
                        className={`p-2.5 rounded-xl text-left text-xs font-sans transition-all border ${
                          projectType === type
                            ? 'bg-cyan-500/20 border-cyan-400 text-white font-semibold'
                            : 'bg-white/[0.02] border-white/5 text-white/60 hover:bg-white/[0.05] hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="text-[11px] font-mono font-bold text-white/60 uppercase tracking-widest"
                  >
                    Your Name, Band, or Company
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-minimal"
                    placeholder="e.g. Artist, Promoter, Music Supervisor, Hiring Manager"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="text-[11px] font-mono font-bold text-white/60 uppercase tracking-widest"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="input-minimal"
                      placeholder="you@domain.com"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-phone"
                      className="text-[11px] font-mono font-bold text-white/60 uppercase tracking-widest"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="input-minimal"
                      placeholder="(865) 000-0000"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="contact-stem-link"
                      className="text-[11px] font-mono font-bold text-cyan-300 uppercase tracking-widest flex items-center gap-1.5"
                    >
                      <UploadCloud className="w-3.5 h-3.5" aria-hidden="true" /> Stems, Reference, Brief, or Role Link
                    </label>
                    <span className="text-[10px] font-mono text-white/60">Optional</span>
                  </div>
                  <input
                    id="contact-stem-link"
                    name="stemLink"
                    type="url"
                    value={formData.stemLink}
                    onChange={(e) => setFormData({ ...formData, stemLink: e.target.value })}
                    className="input-minimal"
                    placeholder="https://dropbox.com/... or job/project URL"
                  />
                  <p className="text-[10px] text-white/60 font-mono">
                    Share 24-bit WAV stems, a shoot moodboard, a sync brief, or a role description link.
                  </p>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-details"
                    className="text-[11px] font-mono font-bold text-white/60 uppercase tracking-widest"
                  >
                    Project Goals, Event Dates, or Role Details
                  </label>
                  <textarea
                    id="contact-details"
                    name="details"
                    rows={4}
                    required
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="input-minimal resize-none"
                    placeholder="Tell Alexander Blue about the sound, shoot, sync cue, or team opportunity—and your timeline..."
                  />
                </div>

                {submitError && (
                  <div role="alert" className="bb-error-alert p-3.5 rounded-xl text-xs font-sans">
                    {submitError}{' '}
                    <a
                      href="mailto:blue@bluebeatproductions.com"
                      className="text-cyan-300 hover:text-cyan-300"
                    >
                      blue@bluebeatproductions.com
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 text-sm font-bold rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black bb-submit-btn flex items-center justify-center gap-2 transition-all cursor-pointer mt-2"
                >
                  {isSubmitting ? (
                    <span>Sending Inquiry...</span>
                  ) : (
                    <>
                      <span>Send Inquiry Direct To Alexander Blue</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full border-t border-white/10 bg-[#01030a] py-12 relative z-10 px-[var(--gutter)]">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <span className="font-display font-black text-white text-lg tracking-wider">
                BLUE BEAT PRODUCTIONS
              </span>
              <span className="text-xs font-mono text-cyan-400">
                {'// Alexander Blue Creative Portfolio'}
              </span>
            </div>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
            <span className="text-xs font-mono text-white/60">
              {`© ${new Date().getFullYear()} Alexander Blue • 301 Cheshire Dr NW #110, Knoxville, TN 37919`}
            </span>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-5 text-xs font-mono text-white/60">
            <Link href="/knoxville-mixing-mastering" className="hover:text-cyan-300 transition-colors">
              Mixing &amp; Mastering
            </Link>
            <Link href="/knoxville-recording-studio" className="hover:text-cyan-300 transition-colors">
              Recording Studio
            </Link>
            <Link href="/concert-artist-photography-knoxville" className="hover:text-cyan-300 transition-colors">
              Concert Photo
            </Link>
            <Link href="/photography" className="hover:text-cyan-300 transition-colors">
              Photography
            </Link>
            <Link href="/about" className="hover:text-cyan-300 transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-cyan-300 transition-colors">
              Contact
            </Link>
            <Link href="/privacy" className="hover:text-cyan-300 transition-colors">
              Privacy
            </Link>
            <a
              href="https://www.airtightaudio.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors"
            >
              Airtight Audio
            </a>
            <a
              href="https://bluecatcollective.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors"
            >
              Blue Cat Collective
            </a>
            <a
              href="https://flyscruffycity.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors"
            >
              Fly Scruffy City
            </a>
            <a
              href="https://simmerdowncentral.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 transition-colors flex items-center gap-1.5"
            >
              <Radio className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span>Simmer Down Central</span>
            </a>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto mt-6 pt-6 border-t border-white/5 text-center sm:text-left">
          <p className="text-[11px] font-mono text-white/60">
            Blue Beat Productions &middot; 301 Cheshire Dr NW #110, Knoxville, TN 37919 &middot;{' '}
            <a href="mailto:blue@bluebeatproductions.com" className="hover:text-cyan-300 transition-colors">
              blue@bluebeatproductions.com
            </a>{' '}
            &middot;{' '}
            <a href="tel:+18659992449" className="hover:text-cyan-300 transition-colors">
              (865) 999-2449
            </a>{' '}
            — flagship portfolio &amp; recording studio of Alexander Blue, connected with{' '}
            <span className="text-white/80">Airtight Audio</span> (sync tech),{' '}
            <span className="text-white/80">Blue Cat Collective</span> (publishing),{' '}
            <span className="text-white/80">Fly Scruffy City</span> (FAA Part 107 aerial media), and{' '}
            <span className="text-white/80">Simmer Down Central</span>.
          </p>
        </div>
      </footer>
    </section>
  );
}
