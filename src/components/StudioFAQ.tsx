import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { STUDIO_FAQS } from '@/lib/seo';

export default function StudioFAQ() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="bb-faq-section">
      <div className="bb-faq-inner">
        <div className="bb-faq-header">
          <div>
            <div className="bb-faq-eyebrow-row">
              <div className="bb-faq-rule" aria-hidden="true" />
              <span className="bb-faq-kicker">
                Studio Standards &amp; Booking Clarity
              </span>
            </div>
            <h2 id="faq-heading" className="bb-faq-title">
              Frequently Asked Questions.
            </h2>
          </div>

          <p className="bb-faq-sub">
            Clear turnaround timelines, stem preparation specs, pricing, and ASCAP licensing details before you send your files.
          </p>
        </div>

        <div className="bb-faq-list">
          {STUDIO_FAQS.map((faq, index) => (
            <details key={faq.question} className="bb-faq-item" open={index === 0}>
              <summary className="bb-faq-summary">
                <span>{faq.question}</span>
                <ChevronDown className="bb-faq-chevron" aria-hidden="true" />
              </summary>
              <div className="bb-faq-answer">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>

        <div className="bb-faq-footer-row">
          <span>Need custom project specs or batch EP/album rates?</span>
          <div className="bb-faq-links">
            <Link href="/knoxville-mixing-mastering" className="bb-faq-link">
              $75 Mastering &amp; Mixing Packages &rarr;
            </Link>
            <Link href="/knoxville-recording-studio" className="bb-faq-link">
              West Knoxville Studio &amp; Keys &rarr;
            </Link>
            <Link href="/concert-artist-photography-knoxville" className="bb-faq-link">
              Knoxville Concert Photography &rarr;
            </Link>
            <Link href="/photography" className="bb-faq-link">
              40-Photo Concert Archive &rarr;
            </Link>
            <Link href="/about" className="bb-faq-link">
              About Alexander Blue &amp; Studio &rarr;
            </Link>
            <Link href="/contact" className="bb-faq-link">
              Direct Booking Page &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
