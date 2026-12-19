'use client';

import React, { useEffect, useRef } from 'react';

interface VideoProcessorProps {
  src: string;
  style?: React.CSSProperties;
}

export default function VideoProcessor({ src, style }: VideoProcessorProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    let animationFrameId: number;

    const processFrame = () => {
      if (!video || !ctx || video.paused || video.ended || video.readyState < 2) {
        animationFrameId = requestAnimationFrame(processFrame);
        return;
      }

      if (canvas.width !== video.videoWidth) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = frame.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];

        if (a === 0) continue;

        // 1. SPILL SUPPRESSION (Remove green fringe)
        // If green is the strongest channel, damp it down
        // We use a more careful threshold here to not kill yellow (R+G)
        if (g > 100 && g > r && g > b) {
          const avg = (r + b) / 2;
          data[i + 1] = avg; 
        }

        // 2. COLOR GRADING (Warmth)
        data[i] = Math.min(255, data[i] + 10);   // Red+
        data[i + 2] = Math.min(255, data[i + 2] + 5); // Blue+
      }

      ctx.putImageData(frame, 0, 0);
      animationFrameId = requestAnimationFrame(processFrame);
    };

    const startProcessing = () => {
      animationFrameId = requestAnimationFrame(processFrame);
    };

    if (video.readyState >= 2) {
      startProcessing();
    } else {
      video.addEventListener('loadedmetadata', startProcessing);
    }

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div style={{ ...style, pointerEvents: 'none' }}>
      <video
        ref={videoRef}
        src={src}
        loop muted playsInline autoPlay
        style={{ display: 'none' }}
      />
      <canvas
        ref={canvasRef}
        style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'contain',
            // Add a slight glow and shadow for blending
            filter: 'drop-shadow(0 0 30px rgba(255, 100, 200, 0.4)) contrast(1.1)'
        }}
      />
    </div>
  );
}
