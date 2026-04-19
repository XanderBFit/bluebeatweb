'use client';

import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="glass fixed top-0 w-full z-[100] px-[var(--gutter)] py-6 flex justify-between items-center">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="display font-bold text-xl tracking-[0.3em]"
      >
        BLUE BEAT
      </motion.div>

      <div className="hidden md:flex gap-12 text-[10px] display tracking-[0.2em]">
        {['Portfolio', 'Experience', 'Inquiry'].map((item) => (
          <motion.a 
            key={item}
            href={`#${item.toLowerCase()}`}
            whileHover={{ color: 'var(--accent-blue)', y: -2 }}
            className="transition-colors duration-300"
          >
            {item}
          </motion.a>
        ))}
      </div>

      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)} className="text-white">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-obsidian border-b border-white/5 p-8 flex flex-col gap-6 md:hidden"
        >
          {['Portfolio', 'Experience', 'Inquiry'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              onClick={() => setIsOpen(false)}
              className="display"
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
