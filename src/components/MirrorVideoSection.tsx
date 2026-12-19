'use client';

import React from 'react';
import styles from '@/app/page.module.css';

export default function MirrorVideoSection() {
  return (
    <section className={styles.section} style={{ 
      backgroundColor: '#050505', 
      padding: 0, 
      overflow: 'hidden',
      marginTop: '-15vh', // Create overlap for blending
      maskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)',
      WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)'
    }}>
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          width: '100%',
          height: '100vh',
          display: 'block',
          objectFit: 'cover'
        }}
      >
        <source src="/assets/mirrorvideo.mp4" type="video/mp4" />
      </video>
    </section>
  );
}
