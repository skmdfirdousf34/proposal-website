'use client';

import { useEffect, useRef, useState } from 'react';

interface FisheyeTextProps {
  text: string;
  subtext?: string;
  fontSize?: string;
  color?: string;
  fontFamily?: string;
}

export default function FisheyeText({ 
  text, 
  subtext, 
  fontSize = '4rem', 
  color = '#f0d232',
  fontFamily = 'AppleGaramondLight' 
}: FisheyeTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isFontLoaded, setIsFontLoaded] = useState(false);

  useEffect(() => {
    // Check if the custom font is loaded
    document.fonts.ready.then(() => {
      setIsFontLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!isFontLoaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = 900; // Slightly wider for long lines
    const h = 500; // Taller for better vertical symmetry
    
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    // 1. Draw Text to offscreen canvas
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Draw Main Text (Center-aligned with extremely tight gap)
    ctx.font = `300 ${fontSize} ${fontFamily}, serif`;
    ctx.fillText(text, w / 2, h / 2 - 5); // Moved closer to center

    // Draw Subtext (Extremely tight gap)
    if (subtext) {
      ctx.font = `300 calc(${fontSize} * 0.45) ${fontFamily}, serif`; 
      ctx.globalAlpha = 0.8;
      ctx.fillText(subtext, w / 2, h / 2 + 36); // Shifted up slightly from +40
    }

    // 2. Apply User's Fisheye Logic with SYMMETRY FIX
    const imgData = ctx.getImageData(0, 0, w * dpr, h * dpr);
    const srcPixels = new Uint32Array(imgData.data.buffer);
    const dstPixels = new Uint32Array(srcPixels.length);
    
    const width = w * dpr;
    const height = h * dpr;

    for (let y = 0; y < height; y++) {
      const ny = (y - height / 2) / (height / 2);
      const ny2 = ny * ny;
      for (let x = 0; x < width; x++) {
        const nx = (x - width / 2) / (width / 2);
        const nx2 = nx * nx;
        
        // BIAS: Reduce the Y-impact to keep lines horizontal (No downward curve)
        const r = Math.sqrt(nx2 + (ny2 * 0.25)); 
        
        if (r <= 1.0) {
          let nr = Math.sqrt(1.0 - r * r);
          nr = (r + (1.0 - nr)) / 2.0;
          
          if (nr <= 1.0) {
            const theta = Math.atan2(ny * 0.5, nx); // Flatten the remapping angle
            const nxn = nr * Math.cos(theta);
            
            // LIFT: Subtle upward shift for the center of the line to fix drooping
            const lift = (1.0 - Math.abs(nx)) * 0.015;
            const nyn = (nr * Math.sin(theta) * 1.2) - lift; 
            
            const x2 = Math.floor(((nxn + 1) * width) / 2);
            const y2 = Math.floor(((nyn + 1) * height) / 2);
            const srcpos = Math.floor(y2 * width + x2);
            
            if (srcpos >= 0 && srcpos < width * height) {
              dstPixels[y * width + x] = srcPixels[srcpos];
            }
          }
        } else {
            dstPixels[y * width + x] = srcPixels[y * width + x];
        }
      }
    }

    // Put distorted pixels back
    imgData.data.set(new Uint8ClampedArray(dstPixels.buffer));
    ctx.putImageData(imgData, 0, 0);

  }, [isFontLoaded, text, subtext, fontSize, color, fontFamily]);

  return (
    <canvas 
      ref={canvasRef} 
      style={{ 
        width: '100%', 
        maxWidth: '800px', 
        height: 'auto',
        filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.5))'
      }} 
    />
  );
}
