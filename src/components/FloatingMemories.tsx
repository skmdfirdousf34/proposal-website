'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import styles from '@/app/page.module.css';

interface MemoryItemProps {
  src: string;
  type: 'image' | 'video';
  top: string;
  left: string;
  size: string;
  parallaxSpeed: number;
  rotation: number;
  blur?: boolean;
  zIndex?: number;
}

const MemoryItem = ({ src, type, top, left, size, parallaxSpeed, rotation, blur, zIndex = 1 }: MemoryItemProps) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, parallaxSpeed]);
  const rotate = useTransform(scrollYProgress, [0, 1], [rotation - 5, rotation + 5]);

  return (
    <motion.div
      ref={ref}
      className={styles.memoryItem}
      style={{
        top,
        left,
        width: size,
        height: 'auto',
        y,
        rotate,
        zIndex,
        filter: blur ? 'blur(4px)' : 'none',
        position: 'absolute'
      }}
    >
      <div className={styles.memoryCardInner}>
        {type === 'image' ? (
          <img src={src} alt="Memory" className={styles.memoryMedia} />
        ) : (
          <video src={src} autoPlay loop muted playsInline className={styles.memoryMedia} />
        )}
      </div>
    </motion.div>
  );
};

export default function FloatingMemories() {
  return (
    <div className={styles.floatingMemoriesContainer}>
      {/* 
          DESIGNER NOTES: 
          - Using asymmetrical balance.
          - Larger items act as anchors.
          - Small blurred items create depth of field.
          - Positions are relative to the parent section.
      */}
      
      {/* SECTION 1: Early Confession area */}
      <MemoryItem 
        src="/assets/asset-15.mp4" 
        type="video" 
        top="10%" 
        left="5%" 
        size="250px" 
        parallaxSpeed={-100} 
        rotation={-5} 
        zIndex={2}
      />
      <MemoryItem 
        src="/assets/asset-24.jpg" 
        type="image" 
        top="15%" 
        left="70%" 
        size="200px" 
        parallaxSpeed={150} 
        rotation={8} 
        zIndex={1}
      />
      <MemoryItem 
        src="/assets/asset-2.jpg" 
        type="image" 
        top="5%" 
        left="40%" 
        size="120px" 
        parallaxSpeed={50} 
        rotation={-12} 
        blur={true}
        zIndex={0}
      />

      {/* SECTION 2: Mid Confession area */}
      <MemoryItem 
        src="/assets/asset-16.mp4" 
        type="video" 
        top="45%" 
        left="75%" 
        size="300px" 
        parallaxSpeed={-200} 
        rotation={4} 
        zIndex={2}
      />
      <MemoryItem 
        src="/assets/asset-5.jpg" 
        type="image" 
        top="40%" 
        left="10%" 
        size="220px" 
        parallaxSpeed={120} 
        rotation={-3} 
        zIndex={1}
      />
      
      {/* SECTION 3: Finale transition area */}
      <MemoryItem 
        src="/assets/asset-17.mp4" 
        type="video" 
        top="75%" 
        left="15%" 
        size="280px" 
        parallaxSpeed={-150} 
        rotation={6} 
        zIndex={2}
      />
      <MemoryItem 
        src="/assets/asset-11.jpg" 
        type="image" 
        top="80%" 
        left="60%" 
        size="180px" 
        parallaxSpeed={80} 
        rotation={-10} 
        zIndex={1}
      />
      <MemoryItem 
        src="/assets/asset-12.jpg" 
        type="image" 
        top="90%" 
        left="30%" 
        size="150px" 
        parallaxSpeed={200} 
        rotation={15} 
        blur={true}
        zIndex={0}
      />
    </div>
  );
}
