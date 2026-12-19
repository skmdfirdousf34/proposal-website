'use client';

import React, { useEffect, useRef } from 'react';

interface ChromaKeyVideoProps {
  src: string;
  style?: React.CSSProperties;
}

export default function ChromaKeyVideo({ src, style }: ChromaKeyVideoProps) {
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

      const vW = video.videoWidth;
      const vH = video.videoHeight;

      if (canvas.width !== vW) {
        canvas.width = vW;
        canvas.height = vH;
      }

      ctx.drawImage(video, 0, 0, vW, vH);
      const frame = ctx.getImageData(0, 0, vW, vH);
      const data = frame.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Refined Chroma Key: 
        // We look for pixels where green is the dominant channel
        // and its intensity is above a threshold.
        if (g > 70 && g > r * 1.3 && g > b * 1.3) {
          data[i + 3] = 0;
        } else if (g > 50 && g > r * 1.1 && g > b * 1.1) {
          // Soft edge for transitional pixels
          data[i + 3] = 128; 
        }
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

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div style={{ ...style, pointerEvents: 'none' }}>
      <video
        ref={videoRef}
        src={src}
        loop
        muted
        playsInline
        autoPlay
        style={{ display: 'none' }}
      />
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}
