'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';
import FisheyeText from './FisheyeText';

export default function ScrollyCanvas() {
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const fgCanvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [bgImages, setBgImages] = useState<HTMLImageElement[]>([]);
  const [fgImages, setFgImages] = useState<HTMLImageElement[]>([]);
  
  const frameCount = 198;

  // Preload Background Images
  useEffect(() => {
    const loadedBg: HTMLImageElement[] = [];
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `/hero-sequence/ezgif-frame-${i.toString().padStart(3, '0')}.png?v=3`;
      loadedBg.push(img);
    }
    setBgImages(loadedBg);

    // Preload Foreground Images (Transparent)
    const loadedFg: HTMLImageElement[] = [];
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `/hero-foreground-new/ezgif-frame-${i.toString().padStart(3, '0')}.png?v=7`;
      if (i === 1) img.onload = () => renderFrame(0);
      loadedFg.push(img);
    }
    setFgImages(loadedFg);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  const drawToCanvas = (canvas: HTMLCanvasElement, img: HTMLImageElement) => {
    const ctx = canvas.getContext('2d');
    if (!ctx || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const logicalWidth = canvas.width / dpr;
    const logicalHeight = canvas.height / dpr;

    const canvasRatio = logicalWidth / logicalHeight;
    const imgRatio = img.width / img.height;
    
    let drawWidth = logicalWidth;
    let drawHeight = logicalHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      drawWidth = logicalHeight * imgRatio;
      offsetX = (logicalWidth - drawWidth) / 2;
    } else {
      drawHeight = logicalWidth / imgRatio;
      offsetY = (logicalHeight - drawHeight) / 2;
    }

    ctx.clearRect(0, 0, logicalWidth, logicalHeight);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  const renderFrame = (index: number) => {
    const idx = Math.floor(index);
    
    // Draw Background
    if (bgImages[idx] && bgCanvasRef.current) {
      drawToCanvas(bgCanvasRef.current, bgImages[idx]);
    }
    
    // Draw Foreground
    if (fgImages[idx] && fgCanvasRef.current) {
      drawToCanvas(fgCanvasRef.current, fgImages[idx]);
    }
  };

  useMotionValueEvent(frameIndex, 'change', (latest) => {
    renderFrame(latest);
  });

  useEffect(() => {
    const handleResize = () => {
      const canvases = [bgCanvasRef.current, fgCanvasRef.current];
      canvases.forEach(canvas => {
        if (canvas) {
          const dpr = window.devicePixelRatio || 1;
          canvas.width = window.innerWidth * dpr;
          canvas.height = window.innerHeight * dpr;
          const ctx = canvas.getContext('2d');
          if (ctx) ctx.scale(dpr, dpr);
        }
      });
      renderFrame(frameIndex.get());
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [bgImages, fgImages]);
  return (
    <div ref={containerRef} style={{ height: '600vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100vw', overflow: 'hidden' }}>
        
        {/* LAYER 1: Background Canvas (Sky/Environment) */}
        <canvas 
          ref={bgCanvasRef}
          style={{
            position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh',
            zIndex: 1, pointerEvents: 'none', transform: 'translateZ(0)'
          }}
        />

        {/* LAYER 2: Sandwich Text (Movie Credits Style Scroll) */}
        <motion.div style={{
          position: 'absolute', top: 0, left: 0, width: '100%',
          zIndex: 2, padding: '0 20px', textAlign: 'center',
          display: 'flex', flexDirection: 'column', gap: '20vh',
          y: useTransform(scrollYProgress, [0, 1], ['100vh', '-400vh']),
          transform: 'translateZ(0)',
        }}>
          {/* Message 1 */}
          <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <FisheyeText 
              text="ek mahina ho gaya..." 
              subtext="aur abhi bhi lagta hai tum message karogi" 
              fontSize="3.2rem"
            />
          </div>

          {/* Message 2 */}
          <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <FisheyeText 
              text="pata nahi kyu..." 
              subtext="but i still miss talking to you" 
              fontSize="3.2rem"
            />
          </div>

          {/* Message 3 */}
          <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <FisheyeText 
              text="maine socha nahi tha" 
              subtext="hum yaha tak aa jayenge" 
              fontSize="3.2rem"
            />
          </div>

          {/* Message 4 */}
          <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <FisheyeText 
              text="itna silence bhi acha nahi hota yrr" 
              subtext="especially jab aadat kisi ki ho jaye" 
              fontSize="3.2rem"
            />
          </div>
        </motion.div>











        {/* LAYER 3: Foreground Canvas (AI Processed Transparent Subject) */}
        <canvas 
          ref={fgCanvasRef}
          style={{
            position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh',
            zIndex: 3, pointerEvents: 'none', transform: 'translateZ(0)'
          }}
        />
        
        {/* Final Fade Transition */}
        <motion.div 
          style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'var(--background)', zIndex: 4,
            opacity: useTransform(scrollYProgress, [0.8, 1], [0, 1])
          }}
        />
      </div>
    </div>
  );
}
