'use client';

import { motion } from 'framer-motion';
import { Trophy, Award, Radio, Plane, Music, ShieldCheck } from 'lucide-react';

const accolades = [
  {
    icon: Trophy,
    title: "#1 BEST DJ IN KNOXVILLE",
    source: "Blank News Knoxville's Finest 2026",
    badge: "WINNER",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30"
  },
  {
    icon: Award,
    title: "#1 BEST PODCAST",
    source: "Simmer Down Central • Blank News 2026",
    badge: "WINNER",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30"
  },
  {
    icon: Radio,
    title: "ON-AIR RESIDENT",
    source: "WUTK 90.3 FM & WOZO 103.9 FM",
    badge: "WEEKLY",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30"
  },
  {
    icon: Plane,
    title: "FAA PART 107 PILOT",
    source: "Commercial Drone Cinematography",
    badge: "LICENSED",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
  },
  {
    icon: Music,
    title: "ASCAP PUBLISHER",
    source: "Blue Beat Productions Sync Catalog",
    badge: "MEMBER",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30"
  },
  {
    icon: ShieldCheck,
    title: "INCLUSIVE STUDIO",
    source: "Safe Space for All Independent Creators",
    badge: "COMMUNITY",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
  }
];

export default function AwardsBanner() {
  return (
    <section className="relative z-20 border-y border-white/10 bg-[#070b14]/90 backdrop-blur-2xl py-8 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-[var(--gutter)]">
        <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-6">
          {/* Header Label */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500" />
            </span>
            <div>
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-300 block">
                Official Recognition &amp; Credentials
              </span>
              <span className="text-[10px] text-white/40 font-sans">
                Knoxville, Tennessee Studio Hub
              </span>
            </div>
          </div>

          {/* Accolade Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 w-full flex-1">
            {accolades.map((acc, index) => {
              const Icon = acc.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="flex flex-col justify-between p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 hover:bg-white/[0.05] transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-[8px] font-mono px-2 py-0.5 rounded-full border ${acc.badgeColor}`}>
                      {acc.badge}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-[11px] font-display font-bold text-white tracking-wide truncate">
                      {acc.title}
                    </h4>
                    <p className="text-[9px] font-sans text-white/50 truncate mt-0.5">
                      {acc.source}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
