'use client';

import React from 'react';
import ChromaKeyVideo from './ChromaKeyVideo';

export default function ConfessionLayers() {
  const layerStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    pointerEvents: 'none',
  };

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {/* 0. BLURRED BACKDROP (Fills the hole left by masking out the old TV) */}
      <img 
        src="/assets/asset-24.jpg" 
        alt="" 
        style={{ ...layerStyle, zIndex: 0, filter: 'blur(30px) saturate(1.2)', transform: 'scale(1.1)' }} 
      />

      {/* 1. SKY */}
      <img 
        src="/assets/confession-layers/sky.png" 
        alt="Sky Layer" 
        style={{ ...layerStyle, zIndex: 1 }} 
      />
      
      {/* 2. GROUND */}
      <img 
        src="/assets/confession-layers/ground.png" 
        alt="Ground Layer" 
        style={{ ...layerStyle, zIndex: 2 }} 
      />
      
      {/* 3. TV VIDEO (Replaced static TV) */}
      <ChromaKeyVideo
        src="/assets/deepshikhaedit.mp4"
        style={{
          position: 'absolute',
          zIndex: 3,
          left: '26%',   // Refined horizontal centering
          top: '42%',    // Lowered to match ground level better
          width: '48%',  // Slightly smaller to fit frame
          height: '35%',
        }}
      />
      
      {/* 4. RABBIT */}
      <img 
        src="/assets/confession-layers/rabbit.png" 
        alt="Rabbit Layer" 
        style={{ ...layerStyle, zIndex: 4 }} 
      />
    </div>
  );
}
