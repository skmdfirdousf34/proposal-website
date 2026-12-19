'use client';

import { useEffect, useRef } from 'react';
import FloatingButterflies from './FloatingButterflies';
import TransitionText from './TransitionText';

export default function TVVideoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={sectionRef} style={{ position: 'absolute', inset: 0 }}>

      {/* Background image */}
      <img
        src="/assets/hero-bg.jpg"
        alt="Memory Transition"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 30vh)',
          maskImage:        'linear-gradient(to bottom, transparent 0%, black 30vh)',
        }}
      />

      {/* Existing overlays */}
      <FloatingButterflies />
      <TransitionText />
    </div>
  );
}
