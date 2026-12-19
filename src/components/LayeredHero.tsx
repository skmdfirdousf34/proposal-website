'use client';

import React from 'react';

export default function LayeredHero() {
  const layerStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    pointerEvents: 'none',
  };

  return (
    <div style={{ 
      position: 'absolute', 
      inset: 0, 
      overflow: 'hidden',
      WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 30vh)',
      maskImage: 'linear-gradient(to bottom, transparent 0%, black 30vh)'
    }}>
      {/* 1. SKY */}
      <img 
        src="/assets/layers/sky.png" 
        alt="Sky Layer" 
        style={{ ...layerStyle, zIndex: 1 }} 
      />
      
      {/* 2. GROUND */}
      <img 
        src="/assets/layers/ground.png" 
        alt="Ground Layer" 
        style={{ ...layerStyle, zIndex: 2 }} 
      />
      
      {/* 3. TV */}
      <img 
        src="/assets/layers/tv.png" 
        alt="TV Layer" 
        style={{ ...layerStyle, zIndex: 3 }} 
      />
      
      {/* 4. RABBIT */}
      <img 
        src="/assets/layers/rabbit.png" 
        alt="Rabbit Layer" 
        style={{ ...layerStyle, zIndex: 4 }} 
      />
    </div>
  );
}
