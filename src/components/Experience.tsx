'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Globe, Camera } from 'lucide-react';

const traits = [
  { icon: Camera, title: 'Tactical Precision', desc: 'Navigating high-pressure stage environments with zero-footprint logistics.' },
  { icon: Zap, title: 'Rapid Delivery', desc: 'Overnight turnaround for social-ready assets and media blasts.' },
  { icon: ShieldCheck, title: 'Brand Alignment', desc: 'Every frame meticulously crafted to amplify your established visual identity.' },
  { icon: Globe, title: 'Global Readiness', desc: 'Equipped and licensed for international tours and remote festivals.' },
];

export default function Experience() {
  return (
    <section id="experience" className="section bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-blue/5 rounded-full blur-[120px] -mr-64 -mt-64" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <p className="display text-accent-blue mb-4">The Experience</p>
            <h2 className="text-6xl md:text-8xl mb-8 leading-tight">
              BEYOND THE<br />
              <span className="serif italic">SHUTTER</span>
            </h2>
            <p className="text-lg mb-12 max-w-lg">
              We don't just capture images; we manage your visual legacy. Blue Beat Productions integrates seamlessly with your tour management, delivering high-impact, brand-aligned imagery in real-time.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {traits.map((trait, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <trait.icon className="text-accent-blue w-6 h-6 mb-2" />
                  <h4 className="display text-[10px] tracking-[0.2em]">{trait.title}</h4>
                  <p className="text-xs text-dim">{trait.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
            className="relative aspect-[4/5] overflow-hidden rounded-sm"
          >
            <img 
              src="/images/Stick and Guest Vocalist.jpg" 
              alt="Elite Production Environment" 
              className="w-full h-full object-cover grayscale brightness-75 transition-all duration-700 hover:grayscale-0"
            />
            <div className="absolute inset-0 border border-white/10 m-4 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
