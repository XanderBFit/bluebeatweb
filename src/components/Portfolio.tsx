'use client';

import { motion } from 'framer-motion';

const works = [
  { id: 1, title: 'Little Stranger', category: 'Live', img: '/images/Little Stranger 1.jpg', size: 'large' },
  { id: 2, title: 'Stage Access', category: 'BTS', img: '/images/Stick and Guest Vocalist.jpg', size: 'small' },
  { id: 3, title: 'The Movement', category: 'Live', img: '/images/Little Stranger & The Movement Jam.jpg', size: 'medium' },
  { id: 4, title: 'Matt Poynter', category: 'Editorial', img: '/images/Matt Poynter 3.jpg', size: 'medium' },
  { id: 5, title: 'Mainstage Riot', category: 'Live', img: '/images/p1.png', size: 'small' },
  { id: 6, title: 'Sonic Wave', category: 'Editorial', img: '/images/p2.png', size: 'medium' },
  { id: 7, title: 'Mixing Obsidian', category: 'Studio', img: '/images/p3.png', size: 'small' },
  { id: 8, title: 'Festival Horizon', category: 'Live', img: '/images/hero.png', size: 'large' },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="section bg-[#050505]">
      <div className="flex justify-between items-end mb-16">
        <div>
          <p className="display text-accent-blue mb-2">Portfolio</p>
          <h2 className="text-5xl md:text-7xl">SELECTED WORKS</h2>
        </div>
        <div className="hidden md:block display text-dim max-w-xs text-right">
          A curated collection of visual storytelling across world stages and private studios.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {works.map((work, index) => (
          <motion.div
            key={work.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className={`relative group overflow-hidden ${
              work.size === 'large' ? 'md:col-span-8 h-[600px]' : 
              work.size === 'medium' ? 'md:col-span-6 h-[400px]' : 
              'md:col-span-4 h-[400px]'
            }`}
          >
            <img 
              src={work.img} 
              alt={work.title} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[50%] group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-8 flex flex-col justify-end">
              <p className="display text-[10px] text-accent-blue mb-1">{work.category}</p>
              <h3 className="text-2xl">{work.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
