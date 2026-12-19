'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const PETAL_COUNT = 25;

const Petal = ({ index }: { index: number }) => {
  const randomDelay = useMemo(() => Math.random() * 10, []);
  const randomDuration = useMemo(() => 8 + Math.random() * 12, []);
  const randomXStart = useMemo(() => -10 + Math.random() * 120, []); // Percent
  const randomXEnd = useMemo(() => randomXStart + (Math.random() - 0.5) * 40, [randomXStart]);
  const randomScale = useMemo(() => 0.4 + Math.random() * 0.8, []);
  const randomRotation = useMemo(() => Math.random() * 360, []);

  return (
    <motion.div
      initial={{ 
        top: '-10%', 
        left: `${randomXStart}%`, 
        rotate: randomRotation,
        opacity: 0,
        scale: randomScale
      }}
      animate={{ 
        top: '110%', 
        left: `${randomXEnd}%`,
        rotate: randomRotation + 720,
        opacity: [0, 0.8, 0.8, 0],
      }}
      transition={{
        duration: randomDuration,
        delay: randomDelay,
        repeat: Infinity,
        ease: 'linear',
      }}
      style={{
        position: 'absolute',
        width: '15px',
        height: '20px',
        background: 'radial-gradient(circle at 30% 30%, #ff85a2, #ff4d6d)',
        borderRadius: '50% 0 50% 50%', // Teardrop/Petal shape
        zIndex: 5,
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        pointerEvents: 'none',
      }}
    />
  );
};

export default function FallingPetals() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {Array.from({ length: PETAL_COUNT }).map((_, i) => (
        <Petal key={i} index={i} />
      ))}
    </div>
  );
}
