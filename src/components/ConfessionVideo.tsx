'use client';

import React, { useEffect, useRef } from 'react';
import FallingPetals from './FallingPetals';

// --- ADJUST THESE VALUES MANUALLY ---
const CONFIG = {
  // TV Video Position & Size
  tv: {
    left: '23%',
    top: '25%',
    width: '52%',
    height: '35%',
    scale: 1.8, // <-- Change this (e.g., 1.2 for 20% bigger)
  },
  // Blurred background area (to fill the hole where original TV was)
  blur: {
    left: '15%',
    top: '30%',
    width: '60%',
    height: '29%',
    amount: '10px',
    brightness: 0.7
  },
  // Rabbit size adjustment
  rabbit: {
    scale: 1.8, // Size
    x: '0px',   // Horizontal move (e.g., '10px', '-20px')
    y: '99px',   // Vertical move (e.g., '10px', '-20px')
  }
};

export default function ConfessionVideo() {
  const layerStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    pointerEvents: 'none',
  };

  const videoRef = useRef<HTMLVideoElement>(null);

  const [isInView, setIsInView] = React.useState(false);
  const [hasBeenUnmuted, setHasBeenUnmuted] = React.useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (videoRef.current) {
          if (entry.isIntersecting) {
            videoRef.current.play().catch(err => console.log("Autoplay blocked:", err));
          } else {
            videoRef.current.pause();
          }
        }
      },
      { threshold: 0.1 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (hasBeenUnmuted) return;

    const unmute = () => {
      // ONLY unmute if the section is currently visible to the user
      if (videoRef.current && isInView) {
        videoRef.current.muted = false;
        videoRef.current.play().catch(() => { });
        setHasBeenUnmuted(true);
      }
    };

    window.addEventListener('click', unmute);
    window.addEventListener('touchstart', unmute);

    return () => {
      window.removeEventListener('click', unmute);
      window.removeEventListener('touchstart', unmute);
    };
  }, [isInView, hasBeenUnmuted]);

  return (
    <div style={{ 
      position: 'absolute', 
      inset: 0, 
      overflow: 'hidden',
      maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
      WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)'
    }}>

      {/* 0. BASE BACKGROUND (Sharp) */}
      <img src="/assets/asset-24.jpg" alt="" style={{ ...layerStyle, zIndex: 0 }} />

      {/* 0.5. BLURRED PATCH (Using backdrop-filter for better control) */}
      <div style={{
        position: 'absolute',
        zIndex: 0.5,
        left: CONFIG.blur.left,
        top: CONFIG.blur.top,
        width: CONFIG.blur.width,
        height: CONFIG.blur.height,
        backdropFilter: `blur(${CONFIG.blur.amount}) brightness(${CONFIG.blur.brightness})`,
        WebkitBackdropFilter: `blur(${'20px'}) brightness(${CONFIG.blur.brightness})`,
        borderRadius: '20px',
        pointerEvents: 'none'
      }} />

      {/* 1. SKY */}
      <img src="/assets/confession-layers/sky.png" alt="Sky" style={{ ...layerStyle, zIndex: 1 }} />

      {/* 2. GROUND */}
      <img src="/assets/confession-layers/ground.png" alt="Ground" style={{ ...layerStyle, zIndex: 2 }} />

      {/* 3. TV VIDEO */}
      <div style={{
        position: 'absolute',
        zIndex: 3,
        left: CONFIG.tv.left,
        top: CONFIG.tv.top,
        width: CONFIG.tv.width,
        height: CONFIG.tv.height,
        transform: `scale(${CONFIG.tv.scale})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <video
          ref={videoRef}
          src="/assets/chroma-keyed-video.webm"
          autoPlay
          muted
          loop
          playsInline
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            filter: `
              drop-shadow(0px 0px 12px rgba(255, 182, 193, 0.8)) 
              drop-shadow(0px 15px 35px rgba(0, 0, 0, 0.6))
              brightness(0.95) 
              contrast(1.1)
              sepia(0.15)
            `
          }}
        />
      </div>

      {/* 4. RABBIT */}
      <img
        src="/assets/confession-layers/rabbit.png"
        alt="Rabbit"
        style={{
          ...layerStyle,
          zIndex: 4,
          transform: `scale(${CONFIG.rabbit.scale}) translate(${CONFIG.rabbit.x}, ${CONFIG.rabbit.y})`,
          transformOrigin: 'bottom center' // Keeps rabbit grounded
        }}
      />

      {/* 5. ROSE PETALS EFFECT */}
      <FallingPetals />
    </div>
  );
}
