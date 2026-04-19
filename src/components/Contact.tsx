'use client';

import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="inquiry" className="section bg-obsidian border-t border-white/5">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="display text-accent-blue mb-4">Availability & Consultation</p>
          <h2 className="text-5xl md:text-8xl mb-12">SECURE YOUR<br /><span className="serif italic">DATES</span></h2>
          
          <p className="text-xl text-dim mb-16 max-w-2xl mx-auto">
            Currently accepting inquiries for Late 2026 World Tours and Selected Elite Events. 
            All collaborations begin with a strategic brand discovery.
          </p>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-24">
            <div className="flex flex-col gap-2">
              <label className="display text-[8px] text-accent-blue">Name / Organization</label>
              <input type="text" className="bg-transparent border-b border-white/20 py-4 outline-none focus:border-accent-blue transition-colors" placeholder="e.g., Live Nation / Artist Management" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="display text-[8px] text-accent-blue">Contact Email</label>
              <input type="email" className="bg-transparent border-b border-white/20 py-4 outline-none focus:border-accent-blue transition-colors" placeholder="your@email.com" />
            </div>
            <div className="md:col-span-2 flex flex-col gap-2">
              <label className="display text-[8px] text-accent-blue">Project Vision</label>
              <textarea rows={1} className="bg-transparent border-b border-white/20 py-4 outline-none focus:border-accent-blue transition-colors resize-none" placeholder="Brief description of the event, tour, or project scale..." />
            </div>
            
            <motion.button 
              whileHover={{ x: 10 }}
              className="md:col-span-2 flex items-center justify-between py-8 border-b border-white/20 group hover:border-accent-blue transition-colors"
            >
              <span className="text-3xl display tracking-tighter group-hover:text-accent-blue transition-colors">INITIATE COLLABORATION</span>
              <ArrowRight className="w-8 h-8 group-hover:text-accent-blue transition-colors" />
            </motion.button>
          </form>

          {/* Social Proof Bar */}
          <div className="pt-24 border-t border-white/5">
            <p className="display text-[8px] text-dim mb-12 uppercase tracking-[0.4em]">Trusted by Industry Giants</p>
            <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-30 grayscale hover:opacity-100 transition-opacity duration-1000">
              {['ATLANTIC RECORDS', 'WARNER MUSIC', 'LIVE NATION', 'ULTRA MUSIC FESTIVAL', 'SONY MUSIC'].map((brand) => (
                <span key={brand} className="display text-[10px] font-bold tracking-[0.2em]">{brand}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <footer className="mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[8px] display text-dim tracking-[0.4em]">
        <span>© 2026 BLUE BEAT PRODUCTIONS</span>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">INSTAGRAM</a>
          <a href="#" className="hover:text-white transition-colors">LINKEDIN</a>
          <a href="#" className="hover:text-white transition-colors">VIMEO</a>
        </div>
        <span>BUILT BY ANTIGRAVITY</span>
      </footer>
    </section>
  );
}
