'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      if (target) {
        setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      id="custom-cursor"
      animate={{
        x: position.x,
        y: position.y,
        scale: isPointer ? 2.5 : 1,
        opacity: isPointer ? 0.3 : 1,
      }}
      transition={{
        x: { type: 'spring', damping: 30, stiffness: 400, restDelta: 0.001 },
        y: { type: 'spring', damping: 30, stiffness: 400, restDelta: 0.001 },
        scale: { duration: 0.2 },
        opacity: { duration: 0.2 },
      }}
      style={{
        translateX: '-50%',
        translateY: '-50%',
        position: 'fixed',
        top: 0,
        left: 0,
      }}
    />
  );
}
